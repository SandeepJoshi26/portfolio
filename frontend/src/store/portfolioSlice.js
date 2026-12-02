import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { certifications as cfgCerts, education as cfgEdu, experience as cfgExp, projects as cfgProjects, skills as cfgSkills } from "../config/portfolio";
import { portfolioApi } from "../services/api";

// Each thunk tries the Django API first and falls back to the local
// config data, so the site still works as a static demo with no backend.
const withFallback = (fn, fallback) => async (_, { rejectWithValue }) => {
  try {
    const data = await fn();
    if (data == null || (Array.isArray(data) && data.length === 0)) return fallback;
    return data;
  } catch {
    return fallback;
  }
};

export const fetchProjects = createAsyncThunk("portfolio/fetchProjects", withFallback(() => portfolioApi.getProjects(), cfgProjects));
export const fetchSkills = createAsyncThunk("portfolio/fetchSkills", async () => {
  try {
    const rows = await portfolioApi.getSkills();
    if (rows.length) {
      const grouped = {};
      rows.forEach((s) => { (grouped[s.category] = grouped[s.category] || []).push(s.name); });
      return grouped;
    }
  } catch { /* fall through */ }
  return cfgSkills;
});
export const fetchExperience = createAsyncThunk("portfolio/fetchExperience", withFallback(() => portfolioApi.getExperience(), cfgExp));
export const fetchEducation = createAsyncThunk("portfolio/fetchEducation", withFallback(() => portfolioApi.getEducation(), cfgEdu));
export const fetchCertifications = createAsyncThunk("portfolio/fetchCertifications", withFallback(() => portfolioApi.getCertifications(), cfgCerts));

const slice = createSlice({
  name: "portfolio",
  initialState: {
    projects: cfgProjects, skills: cfgSkills, experience: cfgExp,
    education: cfgEdu, certifications: cfgCerts,
    status: "idle", error: null, source: "local config",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjects.fulfilled, (s, a) => { s.projects = a.payload; })
      .addCase(fetchSkills.fulfilled, (s, a) => { s.skills = a.payload; })
      .addCase(fetchExperience.fulfilled, (s, a) => { s.experience = a.payload; })
      .addCase(fetchEducation.fulfilled, (s, a) => { s.education = a.payload; })
      .addCase(fetchCertifications.fulfilled, (s, a) => { s.certifications = a.payload; });
  },
});

export default slice.reducer;
