/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, MapPin, Clock, ArrowRight, ShieldCheck, Users, Heart, Sparkles, Upload, X, CheckCircle } from 'lucide-react';
import { JOBS } from '../data';
import { Job } from '../types';

export default function CareersView() {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [activeStep, setActiveStep] = useState(1);
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [activeDepartment, setActiveDepartment] = useState<'All' | 'Engineering & Design' | 'Operations' | 'Safety & Field Operations'>('All');

  // Stepper Forms State
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [experienceYears, setExperienceYears] = useState('3-5 years');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [coverNote, setCoverNote] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Filter Jobs
  const filteredJobs = JOBS.filter(
    (j) => activeDepartment === 'All' || j.department === activeDepartment
  );

  // Drag and Drop Handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type === 'application/pdf' || file.name.endsWith('.docx')) {
        setUploadedFile(file);
      } else {
        alert('Please upload only PDF or Word documents.');
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedFile(file);
    }
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeStep < 4) {
      setActiveStep(activeStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (activeStep > 1) {
      setActiveStep(activeStep - 1);
    }
  };

  const handleApplyClick = (job: Job) => {
    setSelectedJob(job);
    setActiveStep(1);
    setUploadedFile(null);
    setApplicantName('');
    setApplicantEmail('');
    setApplicantPhone('');
    setLinkedinUrl('');
    setCoverNote('');
  };

  return (
    <div id="careers-view" className="bg-slate-55 text-slate-800 min-h-screen pt-28 pb-24 selection:bg-emerald-100 selection:text-emerald-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Header Hero */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-xs font-mono font-bold tracking-widest text-emerald-700 uppercase">
            Careers at Skanska
          </h1>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-sans tracking-tight text-slate-900">
            Build Something That Matters
          </h2>
          <p className="text-slate-655 font-sans">
            We are looking for architects, heavy equipment specialists, and civil engineering pathfinders who believe carbon-neutral targets should be engineered today, not delayed until tomorrow.
          </p>
        </div>

        {/* Culture & Benefits banner */}
        <section id="culture-section" className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div className="p-3 bg-emerald-50 text-emerald-750 border border-emerald-150 rounded-xl w-fit">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold font-sans text-slate-900">Uncompromising Safety</h3>
            <p className="text-sm text-slate-600 leading-relaxed font-sans">
              Our signature "Injury-Free Environment" culture provides on-site smart wearables and intense safety support, making our work sites the safest in North America.
            </p>
          </div>

          <div className="p-8 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div className="p-3 bg-teal-50 text-teal-750 border border-teal-150 rounded-xl w-fit">
              <Users className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold font-sans text-slate-900">Radical Transparency</h3>
            <p className="text-sm text-slate-600 leading-relaxed font-sans">
              We operate with highly open corporate governance and ethical standards, promoting flat communication where every voice on-site holds authority.
            </p>
          </div>

          <div className="p-8 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div className="p-3 bg-sky-50 text-sky-750 border border-sky-150 rounded-xl w-fit">
              <Heart className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold font-sans text-slate-900">Carbon Footprint Offsets</h3>
            <p className="text-sm text-slate-600 leading-relaxed font-sans">
              We match our team’s dedication with sustainable pensions, electric corporate vehicle options, and fully funded credits for continuous environmental education.
            </p>
          </div>
        </section>

        {/* Job Listings Grid */}
        <section id="openings-section" className="space-y-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-slate-200/85 pb-6">
            <div>
              <h3 className="text-2xl font-extrabold font-sans text-slate-900">Current Opportunities</h3>
              <p className="text-sm text-slate-550 mt-1">Join our team on landmark, low-impact developments.</p>
            </div>
            
            {/* Dept Filter */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'All', label: 'All Jobs' },
                { id: 'Engineering & Design', label: 'Design & Eng' },
                { id: 'Operations', label: 'Operations' },
                { id: 'Safety & Field Operations', label: 'Safety & Field' }
              ].map((dept) => (
                <button
                  key={dept.id}
                  onClick={() => setActiveDepartment(dept.id as any)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-all border ${
                    activeDepartment === dept.id
                      ? 'bg-emerald-600 text-white border-emerald-650 shadow-xs'
                      : 'bg-slate-50 text-slate-500 hover:text-slate-800 hover:bg-slate-100 border border-slate-250/60'
                  }`}
                >
                  {dept.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                id={`job-card-${job.id}`}
                className="p-6 md:p-8 bg-white rounded-2xl border border-slate-200 hover:border-emerald-600/35 transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xs"
              >
                <div className="space-y-3 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                    <span className="px-2.5 py-0.5 bg-emerald-50 border border-emerald-200/70 text-emerald-800 rounded-md font-bold">
                      {job.department}
                    </span>
                    <span className="flex items-center text-slate-500">
                      <MapPin className="h-3.5 w-3.5 mr-1 text-emerald-650" />
                      {job.location}
                    </span>
                    <span className="flex items-center text-slate-500">
                      <Clock className="h-3.5 w-3.5 mr-1 text-emerald-650" />
                      {job.type}
                    </span>
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 font-sans">{job.title}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed font-sans">
                    {job.description}
                  </p>
                </div>

                <button
                  onClick={() => handleApplyClick(job)}
                  className="px-6 py-3 bg-slate-50 border border-slate-200 hover:border-emerald-650 hover:bg-emerald-50 text-emerald-800 hover:text-emerald-900 rounded-xl text-sm font-bold transition-all shrink-0 flex items-center justify-center space-x-2 group hover:scale-105 shadow-xs"
                >
                  <span>Apply Now</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform text-emerald-650" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Application Wizard / Stepper Drawer */}
        <AnimatePresence>
          {selectedJob && (
            <div id="app-form-backdrop" className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-xs">
              <motion.div
                id="app-form-panel"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'tween', duration: 0.4 }}
                className="w-full max-w-xl bg-white h-full overflow-y-auto shadow-2xl border-l border-slate-200 flex flex-col text-slate-800"
              >
                {/* Header */}
                <div className="sticky top-0 bg-white/95 backdrop-blur px-6 py-4 border-b border-slate-150 flex items-center justify-between z-10">
                  <div>
                    <span className="text-[10px] font-mono text-emerald-700 uppercase tracking-widest block font-bold">
                      Careers Portal
                    </span>
                    <h3 className="text-sm font-extrabold text-slate-900 font-sans max-w-[320px] truncate">
                      Applying: {selectedJob.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setSelectedJob(null)}
                    className="p-2 rounded-full hover:bg-slate-50 text-slate-400 hover:text-slate-700 transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Progress Indicators */}
                <div id="stepper-progress-bar" className="px-6 py-4 bg-slate-50 border-b border-slate-150 grid grid-cols-4 gap-2">
                  {[
                    { step: 1, label: 'Profile' },
                    { step: 2, label: 'Experience' },
                    { step: 3, label: 'Materials' },
                    { step: 4, label: 'Confirmation' },
                  ].map((s) => (
                    <div key={s.step} className="space-y-1">
                      <div className={`h-1 rounded ${
                        activeStep >= s.step ? 'bg-emerald-600' : 'bg-slate-200'
                      }`}></div>
                      <span className={`block text-[10px] font-mono text-center tracking-tight ${
                        activeStep === s.step ? 'text-emerald-750 font-bold' : 'text-slate-400'
                      }`}>
                        {s.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Wizard Body Forms */}
                <div className="p-6 md:p-8 flex-grow">
                  <form onSubmit={handleNextStep} className="space-y-6">
                    
                    {/* STEP 1: Personal Details */}
                    {activeStep === 1 && (
                      <div id="step-1-content" className="space-y-4">
                        <h4 className="text-xs font-mono font-bold text-slate-550 uppercase tracking-wider">
                          1. Personal & Contact Details
                        </h4>
                        
                        <div className="space-y-1">
                          <label className="block text-xs text-slate-500 font-mono uppercase font-bold">Full Name</label>
                          <input
                            type="text"
                            required
                            value={applicantName}
                            onChange={(e) => setApplicantName(e.target.value)}
                            placeholder="John Doe"
                            className="w-full px-4 py-3 bg-white border border-slate-250 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-600 text-sm"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="block text-xs text-slate-500 font-mono uppercase font-bold">Email Address</label>
                          <input
                            type="email"
                            required
                            value={applicantEmail}
                            onChange={(e) => setApplicantEmail(e.target.value)}
                            placeholder="johndoe@corporate.com"
                            className="w-full px-4 py-3 bg-white border border-slate-250 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-600 text-sm"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="block text-xs text-slate-500 font-mono uppercase font-bold">Phone Number</label>
                          <input
                            type="tel"
                            required
                            value={applicantPhone}
                            onChange={(e) => setApplicantPhone(e.target.value)}
                            placeholder="+1 (206) 555-0100"
                            className="w-full px-4 py-3 bg-white border border-slate-250 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-600 text-sm"
                          />
                        </div>

                        <div className="pt-4">
                          <button
                            type="submit"
                            className="w-full py-3 bg-emerald-600 hover:bg-emerald-750 text-white rounded-xl text-xs font-bold uppercase tracking-widest transition-all shadow-sm"
                          >
                            Next: Professional Experience
                          </button>
                        </div>
                      </div>
                    )}

                    {/* STEP 2: Professional Details */}
                    {activeStep === 2 && (
                      <div id="step-2-content" className="space-y-4">
                        <h4 className="text-xs font-mono font-bold text-slate-550 uppercase tracking-wider">
                          2. Professional Experience & Links
                        </h4>
                        
                        <div className="space-y-1">
                          <label className="block text-xs text-slate-500 font-mono uppercase font-bold">Years of Specialty Experience</label>
                          <select
                            value={experienceYears}
                            onChange={(e) => setExperienceYears(e.target.value)}
                            className="w-full px-4 py-3 bg-white border border-slate-250 rounded-xl text-slate-800 focus:outline-none focus:border-emerald-600 text-sm"
                          >
                            <option>1-2 years</option>
                            <option>3-5 years</option>
                            <option>5-10 years</option>
                            <option>10+ years</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="block text-xs text-slate-500 font-mono uppercase font-bold">LinkedIn / Portfolio URL (Optional)</label>
                          <input
                            type="url"
                            value={linkedinUrl}
                            onChange={(e) => setLinkedinUrl(e.target.value)}
                            placeholder="https://linkedin.com/in/username"
                            className="w-full px-4 py-3 bg-white border border-slate-250 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-600 text-sm"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="block text-xs text-slate-500 font-mono uppercase font-bold">Why do you want to join our sustainable mission?</label>
                          <textarea
                            rows={3}
                            required
                            value={coverNote}
                            onChange={(e) => setCoverNote(e.target.value)}
                            placeholder="Share your design philosophy or active worksite safety beliefs..."
                            className="w-full px-4 py-3 bg-white border border-slate-250 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-600 text-sm"
                          />
                        </div>

                        <div className="flex gap-3 pt-4">
                          <button
                            type="button"
                            onClick={handlePrevStep}
                            className="w-1/3 py-3 bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-600 rounded-xl text-xs font-bold uppercase tracking-widest transition-all"
                          >
                            Back
                          </button>
                          <button
                            type="submit"
                            className="w-2/3 py-3 bg-emerald-600 hover:bg-emerald-750 text-white rounded-xl text-xs font-bold uppercase tracking-widest transition-all"
                          >
                            Next: Upload Documents
                          </button>
                        </div>
                      </div>
                    )}

                    {/* STEP 3: Document Upload (Drag & Drop compliant!) */}
                    {activeStep === 3 && (
                      <div id="step-3-content" className="space-y-4">
                        <h4 className="text-xs font-mono font-bold text-slate-550 uppercase tracking-wider">
                          3. Upload CV / Resume
                        </h4>
                        
                        <p className="text-xs text-slate-500 font-medium">
                          Please attach your resume, engineering licenses, or project portfolio files (PDF or DOCX format, up to 10MB).
                        </p>

                        {/* Drag and Drop Box */}
                        <div
                          id="file-drop-target"
                          onDragOver={handleDragOver}
                          onDragLeave={handleDragLeave}
                          onDrop={handleDrop}
                          onClick={() => fileInputRef.current?.click()}
                          className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
                            isDragOver
                              ? 'border-emerald-500 bg-emerald-50/60'
                              : uploadedFile
                              ? 'border-emerald-500/40 bg-emerald-50/30'
                              : 'border-slate-250 bg-slate-50/50 hover:border-slate-350'
                          }`}
                        >
                          <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            accept=".pdf,.docx"
                            className="hidden"
                          />
                          
                          <div className="space-y-3">
                            <Upload className="h-10 w-10 text-emerald-600 mx-auto" />
                            {uploadedFile ? (
                              <div id="file-chosen" className="space-y-1">
                                <span className="block text-sm font-bold text-slate-900 truncate max-w-xs mx-auto">
                                  {uploadedFile.name}
                                </span>
                                <span className="block text-[10px] text-emerald-750 font-mono uppercase font-bold">
                                  Ready to submit ({(uploadedFile.size / 1024 / 1024).toFixed(2)} MB)
                                </span>
                              </div>
                            ) : (
                              <div id="no-file-chosen" className="space-y-1">
                                <span className="block text-sm text-slate-600">
                                  Drag and drop your file here, or <span className="text-emerald-700 font-bold hover:underline">browse</span>
                                </span>
                                <span className="block text-[10px] text-slate-400 font-mono font-bold">
                                  Supports PDF or Word documents
                                </span>
                              </div>
                            )}
                          </div>
                        </div>

                        {uploadedFile && (
                          <div className="flex justify-end">
                            <button
                              type="button"
                              onClick={() => setUploadedFile(null)}
                              className="text-xs text-red-600 hover:text-red-700 flex items-center space-x-1 font-bold"
                            >
                              <X className="h-3 w-3" />
                              <span>Remove file</span>
                            </button>
                          </div>
                        )}

                        <div className="flex gap-3 pt-4">
                          <button
                            type="button"
                            onClick={handlePrevStep}
                            className="w-1/3 py-3 bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-600 rounded-xl text-xs font-bold uppercase tracking-widest transition-all"
                          >
                            Back
                          </button>
                          <button
                            type="submit"
                            disabled={!uploadedFile}
                            className={`w-2/3 py-3 text-white rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                              uploadedFile
                                ? 'bg-emerald-600 hover:bg-emerald-750'
                                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                            }`}
                          >
                            Submit Application
                          </button>
                        </div>
                      </div>
                    )}

                    {/* STEP 4: Confirmation & Automated Review */}
                    {activeStep === 4 && (
                      <div id="step-4-content" className="space-y-6 text-center py-4">
                        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl w-fit mx-auto text-emerald-750 shadow-xs">
                          <CheckCircle className="h-12 w-12" />
                        </div>
                        
                        <div className="space-y-2">
                          <h3 className="text-xl font-bold text-slate-900 font-sans">Application Received!</h3>
                          <p className="text-xs text-emerald-750 font-mono font-bold">
                            APPLICATION ID: VER-{Math.floor(100000 + Math.random() * 900000)}
                          </p>
                        </div>

                        <div className="p-4 bg-slate-50 rounded-xl border border-slate-150 text-left text-xs font-sans space-y-2 text-slate-650">
                          <div className="font-extrabold text-slate-850 border-b border-slate-200 pb-2 mb-2">Submitted details:</div>
                          <div><span className="text-slate-450 font-mono uppercase font-bold">Position:</span> {selectedJob.title}</div>
                          <div><span className="text-slate-450 font-mono uppercase font-bold">Applicant:</span> {applicantName}</div>
                          <div><span className="text-slate-450 font-mono uppercase font-bold">Contact:</span> {applicantEmail} | {applicantPhone}</div>
                          <div><span className="text-slate-450 font-mono uppercase font-bold">CV Attached:</span> {uploadedFile?.name || 'N/A'}</div>
                        </div>

                        <p className="text-xs text-slate-500 font-sans leading-relaxed font-semibold">
                          A HR recruitment representative specialized in our **{selectedJob.department}** division will review your qualifications and licenses against regional state guidelines. You will receive an email confirmation momentarily.
                        </p>

                        <div className="pt-2">
                          <button
                            type="button"
                            onClick={() => setSelectedJob(null)}
                            className="w-full py-3 bg-slate-100 border border-slate-250 text-slate-700 hover:bg-slate-200 rounded-xl text-xs font-bold uppercase tracking-widest transition-all"
                          >
                            Return to Careers Portal
                          </button>
                        </div>
                      </div>
                    )}

                  </form>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
