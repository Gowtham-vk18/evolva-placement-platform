import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, ChevronDown } from 'lucide-react';

import PageHeader from '../../components/Common/PageHeader/PageHeader';
import DashboardCard from '../../components/Dashboard/DashboardCard/DashboardCard';

import SkillSummary from '../../components/SkillGap/SkillSummary/SkillSummary';
import SkillRadar from '../../components/SkillGap/SkillRadar/SkillRadar';
import SkillComparison from '../../components/SkillGap/SkillComparison/SkillComparison';
import MissingSkills from '../../components/SkillGap/MissingSkills/MissingSkills';
import PrioritySkills from '../../components/SkillGap/PrioritySkills/PrioritySkills';
import LearningRoadmap from '../../components/SkillGap/LearningRoadmap/LearningRoadmap';
import NextBestStep from '../../components/SkillGap/NextBestStep/NextBestStep';

import {
  targetRoles,
  skillSummaryCards,
  radarDataByRole,
  skillComparisonByRole,
  missingSkillsByRole,
  prioritySkillsByRole,
  roadmapByRole,
  nextBestStepByRole,
} from '../../constants/skillGapData';

const SkillGap = () => {
  const [selectedRole, setSelectedRole] = useState(targetRoles[0]);

  // Derive data from selected role — ready to be replaced by API calls
  const radarData = radarDataByRole[selectedRole] ?? [];
  const comparisonData = skillComparisonByRole[selectedRole] ?? [];
  const missingData = missingSkillsByRole[selectedRole] ?? [];
  const priorityData = prioritySkillsByRole[selectedRole] ?? [];
  const roadmapData = roadmapByRole[selectedRole] ?? [];
  const nextStep = nextBestStepByRole[selectedRole] ?? {};

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col gap-6 font-sans"
    >
      {/* ── Page Header ─────────────────────────────────────────────── */}
      <PageHeader
        title="Skill Gap Analysis"
        subtitle="Identify the skills you have, discover the skills you are missing, and follow a personalized roadmap to become placement ready."
        showDate={false}
      >
        {/* AI Badge */}
        <div className="flex items-center gap-1.5 bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 text-primary dark:text-blue-400 px-3 py-1.5 rounded-full text-[10px] font-extrabold tracking-wide select-none">
          <Cpu className="h-3 w-3" />
          AI-Powered Analysis
        </div>
      </PageHeader>

      {/* ── Target Role Selector ─────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2xl px-5 py-4 shadow-sm select-none">
        <span className="text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-widest whitespace-nowrap">
          Target Career
        </span>
        <div className="relative w-full sm:w-64">
          <select
            id="target-role-select"
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="w-full appearance-none bg-slate-50 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700 text-slate-800 dark:text-slate-100 text-sm font-bold rounded-xl px-4 py-2.5 pr-9 cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/30 transition-colors"
          >
            {targetRoles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        </div>
        <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
          Showing skill analysis for{' '}
          <span className="font-extrabold text-primary dark:text-blue-400">{selectedRole}</span>
        </span>
      </div>

      {/* ── Skill Summary Cards ───────────────────────────────────────── */}
      <SkillSummary cards={skillSummaryCards} />

      {/* ── Radar + Comparison side-by-side ──────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DashboardCard
          title="Your Skill Profile"
          subtitle="Current vs required skill levels across key competencies"
        >
          <SkillRadar data={radarData} />
        </DashboardCard>

        <DashboardCard
          title="Skill Level Comparison"
          subtitle="Detailed progress bars comparing your current and required levels"
        >
          <SkillComparison skills={comparisonData} />
        </DashboardCard>
      </div>

      {/* ── Missing Skills ────────────────────────────────────────────── */}
      <DashboardCard
        title={`Missing Skills (${missingData.length})`}
        subtitle="Skills you need to develop to qualify for your target role"
      >
        <MissingSkills skills={missingData} />
      </DashboardCard>

      {/* ── Priority Skills + Roadmap side-by-side ────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DashboardCard
          title="Skills You Should Learn First"
          subtitle="Top 3 highest-impact skills based on your current gaps"
        >
          <PrioritySkills skills={priorityData} />
        </DashboardCard>

        <DashboardCard
          title="Learning Roadmap"
          subtitle="Your structured path from foundation to placement readiness"
        >
          <LearningRoadmap steps={roadmapData} />
        </DashboardCard>
      </div>

      {/* ── AI Next Best Step ─────────────────────────────────────────── */}
      <NextBestStep message={nextStep.message} cta={nextStep.cta} />
    </motion.div>
  );
};

export default SkillGap;
