'use client'

import React, { useState } from 'react';
import { Check, ChevronRight } from 'lucide-react';

export default function Home() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    rosterName: 'Texas Members Roster',
    description: 'Daily roster report for all active members in Texas region',
    baseTable: 'Master',
    isValid: true
  });

  const steps = [
    { id: 0, name: 'Roster Info', description: 'Basic information' },
    { id: 1, name: 'Query Builder', description: 'Build SQL query' },
    { id: 2, name: 'Preview SQL', description: 'Review query' },
    { id: 3, name: 'SFTP Config', description: 'Configure destination' },
    { id: 4, name: 'Schedule', description: 'Set schedule' },
    { id: 5, name: 'Review', description: 'Review & create' }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleStepClick = (stepId) => {
    setCurrentStep(stepId);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
            <span>Rosters</span>
            <ChevronRight className="w-4 h-4" />
            <span className="text-slate-900">New Roster</span>
          </div>
          <h1 className="text-3xl font-bold text-slate-900">New Roster</h1>
        </div>

        {/* Stepper */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-8 mb-6">
          <div className="flex items-center justify-between mb-12">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center flex-1">
                {/* Step Circle */}
                <div className="flex flex-col items-center">
                  <button
                    onClick={() => handleStepClick(step.id)}
                    className={`
                      relative flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all
                      ${currentStep === step.id 
                        ? 'border-blue-600 bg-blue-600 text-white' 
                        : currentStep > step.id
                        ? 'border-green-600 bg-green-600 text-white'
                        : 'border-slate-300 bg-white text-slate-400'
                      }
                      ${currentStep !== step.id && 'hover:border-blue-400 cursor-pointer'}
                    `}
                  >
                    {currentStep > step.id ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      <span className="text-sm font-semibold">{step.id + 1}</span>
                    )}
                  </button>
                  
                  {/* Step Label */}
                  <div className="mt-2 text-center">
                    <div className={`text-sm font-medium ${
                      currentStep >= step.id ? 'text-slate-900' : 'text-slate-400'
                    }`}>
                      {step.name}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      {step.description}
                    </div>
                  </div>
                </div>

                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className={`
                    flex-1 h-0.5 mx-4 -mt-12 transition-all
                    ${currentStep > step.id ? 'bg-green-600' : 'bg-slate-300'}
                  `} />
                )}
              </div>
            ))}
          </div>

          {/* Step Content */}
          <div className="mt-8">
            {currentStep === 0 && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-slate-900 mb-4">Roster Information</h2>
                
                {formData.rosterName && (
                  <div className="flex items-center gap-2 text-green-600 text-sm mb-4">
                    <Check className="w-4 h-4" />
                    <span className="font-medium">Query Valid</span>
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Roster Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.rosterName}
                      onChange={(e) => setFormData({...formData, rosterName: e.target.value})}
                      className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter roster name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Description
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      rows="4"
                      placeholder="Enter description"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Report Type
                    </label>
                    <select className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option>Select type...</option>
                      <option>Member Roster</option>
                      <option>Claims Report</option>
                      <option>Eligibility Report</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 1 && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-slate-900 mb-4">Query Builder</h2>
                
                <div className="flex gap-2 border-b border-slate-200 mb-6">
                  <button className="px-4 py-2 text-sm font-medium text-blue-600 border-b-2 border-blue-600">
                    Query Builder
                  </button>
                  <button className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900">
                    SQL
                  </button>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Base Table
                    </label>
                    <p className="text-xs text-slate-500 mb-2">
                      This is the table that other tables will need to join from
                    </p>
                    <select 
                      value={formData.baseTable}
                      onChange={(e) => setFormData({...formData, baseTable: e.target.value})}
                      className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select table...</option>
                      <option value="master">Master</option>
                      <option value="medicaid">Medicaid Master</option>
                      <option value="medicare">Medicare Commercial Master</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Connected Table
                    </label>
                    <p className="text-xs text-slate-500 mb-2">
                      A connected table to get more data from
                    </p>
                    <select className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option>Subscriptions</option>
                      <option>table_2</option>
                      <option>table_3</option>
                    </select>
                  </div>

                  <div className="pt-4">
                    <h3 className="text-sm font-medium text-slate-900 mb-2">Rules</h3>
                    <p className="text-xs text-slate-500 mb-4">
                      These are the set of conditions which dictate the query
                    </p>
                    
                    <div className="border border-slate-200 rounded-md overflow-hidden">
                      <table className="w-full">
                        <thead className="bg-slate-50">
                          <tr>
                            <th className="px-4 py-3 text-left text-xs font-medium text-slate-700">Table</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-slate-700">Field</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-slate-700">Condition</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-slate-700">Value</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-slate-700">Operator</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-t border-slate-200">
                            <td className="px-4 py-3">
                              <select className="w-full px-2 py-1 text-sm border border-slate-300 rounded">
                                <option>Master</option>
                              </select>
                            </td>
                            <td className="px-4 py-3">
                              <select className="w-full px-2 py-1 text-sm border border-slate-300 rounded">
                                <option>State</option>
                              </select>
                            </td>
                            <td className="px-4 py-3">
                              <select className="w-full px-2 py-1 text-sm border border-slate-300 rounded">
                                <option>Equals</option>
                              </select>
                            </td>
                            <td className="px-4 py-3">
                              <input 
                                type="text" 
                                defaultValue="TX"
                                className="w-full px-2 py-1 text-sm border border-slate-300 rounded"
                              />
                            </td>
                            <td className="px-4 py-3">
                              <select className="w-full px-2 py-1 text-sm border border-slate-300 rounded">
                                <option>AND</option>
                                <option>OR</option>
                              </select>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    
                    <button className="mt-4 px-4 py-2 text-sm font-medium text-slate-700 border border-slate-300 rounded-md hover:bg-slate-50">
                      + Add Rule
                    </button>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-slate-900 mb-4">SQL Preview</h2>
                <div className="bg-slate-900 rounded-lg p-6 text-white font-mono text-sm">
                  <pre>{`SELECT 
  m.member_id,
  m.first_name,
  m.last_name,
  m.state,
  s.subscription_date
FROM Master m
LEFT JOIN Subscriptions s ON m.member_id = s.member_id
WHERE m.state = 'TX'`}</pre>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Check className="w-4 h-4 text-green-600" />
                  <span>Estimated rows: ~12,450</span>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-slate-900 mb-4">SFTP Configuration</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Host/Server
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="sftp.example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Port
                    </label>
                    <input
                      type="number"
                      defaultValue="22"
                      className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-slate-900 mb-4">Schedule Configuration</h2>
                <button className="px-4 py-2 text-sm font-medium text-blue-600 border border-blue-600 rounded-md hover:bg-blue-50">
                  + Add Schedule
                </button>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Frequency
                    </label>
                    <select className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option>Daily</option>
                      <option>Weekly</option>
                      <option>Monthly</option>
                      <option>Custom Cron</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Time
                      </label>
                      <input
                        type="time"
                        defaultValue="09:00"
                        className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Timezone
                      </label>
                      <select className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <option>America/New_York (EST)</option>
                        <option>America/Chicago (CST)</option>
                        <option>America/Los_Angeles (PST)</option>
                      </select>
                    </div>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-md p-4 text-sm text-blue-900">
                    📅 This report will run every day at 9:00 AM EST
                  </div>
                </div>
              </div>
            )}

            {currentStep === 5 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-slate-900">Review Your Roster</h2>
                  <span className="text-sm text-slate-500">Review all details before creating</span>
                </div>

                {/* Roster Information Section */}
                <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                  <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-semibold">
                        1
                      </div>
                      <h3 className="text-base font-semibold text-slate-900">Roster Information</h3>
                    </div>
                    <button 
                      onClick={() => handleStepClick(0)}
                      className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Edit
                    </button>
                  </div>
                  <div className="px-6 py-5 space-y-4">
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">Roster Name</span>
                        <p className="mt-1 text-sm text-slate-900 font-medium">
                          {formData.rosterName || 'Texas Members Roster'}
                        </p>
                      </div>
                      <div>
                        <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">Report Type</span>
                        <p className="mt-1 text-sm text-slate-900">Member Roster</p>
                      </div>
                      <div>
                        <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">Created By</span>
                        <p className="mt-1 text-sm text-slate-900">John Smith</p>
                      </div>
                    </div>
                    {formData.description && (
                      <div>
                        <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">Description</span>
                        <p className="mt-1 text-sm text-slate-700">{formData.description}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Query Configuration Section */}
                <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                  <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-semibold">
                        2
                      </div>
                      <h3 className="text-base font-semibold text-slate-900">Query Configuration</h3>
                    </div>
                    <button 
                      onClick={() => handleStepClick(1)}
                      className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Edit
                    </button>
                  </div>
                  <div className="px-6 py-5 space-y-4">
                    <div>
                      <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">Base Table</span>
                      <p className="mt-1 text-sm text-slate-900 font-medium">
                        {formData.baseTable || 'Master'}
                      </p>
                    </div>
                    <div>
                      <span className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-2 block">Connected Tables</span>
                      <div className="flex gap-2">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
                          Subscriptions
                        </span>
                      </div>
                    </div>
                    <div>
                      <span className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-2 block">Rules Applied</span>
                      <div className="bg-slate-50 border border-slate-200 rounded-md p-3">
                        <code className="text-xs text-slate-700">
                          Master.State <span className="text-blue-600">equals</span> &quot;TX&quot;
                        </code>
                      </div>
                    </div>
                  </div>
                </div>

                {/* SQL Query Section */}
                <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                  <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-semibold">
                        3
                      </div>
                      <h3 className="text-base font-semibold text-slate-900">SQL Query</h3>
                    </div>
                    <button 
                      onClick={() => handleStepClick(2)}
                      className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                    >
                      View Full Query
                    </button>
                  </div>
                  <div className="px-6 py-5">
                    <div className="bg-slate-900 rounded-md p-4 text-white font-mono text-xs">
                      <pre className="overflow-x-auto">{`SELECT m.member_id, m.first_name, m.last_name, m.state
FROM Master m
LEFT JOIN Subscriptions s ON m.member_id = s.member_id
WHERE m.state = 'TX'`}</pre>
                    </div>
                    <div className="mt-3 flex items-center gap-2 text-sm text-slate-600">
                      <Check className="w-4 h-4 text-green-600" />
                      <span>Estimated rows: ~12,450</span>
                    </div>
                  </div>
                </div>

                {/* SFTP Configuration Section */}
                <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                  <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-semibold">
                        4
                      </div>
                      <h3 className="text-base font-semibold text-slate-900">SFTP Configuration</h3>
                    </div>
                    <button 
                      onClick={() => handleStepClick(3)}
                      className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Edit
                    </button>
                  </div>
                  <div className="px-6 py-5 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">Server</span>
                        <p className="mt-1 text-sm text-slate-900 font-mono">sftp.example.com:22</p>
                      </div>
                      <div>
                        <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">Username</span>
                        <p className="mt-1 text-sm text-slate-900">roster_user</p>
                      </div>
                      <div>
                        <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">Remote Path</span>
                        <p className="mt-1 text-sm text-slate-900 font-mono">/reports/rosters/</p>
                      </div>
                      <div>
                        <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">File Format</span>
                        <p className="mt-1 text-sm text-slate-900">CSV</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-green-700 bg-green-50 border border-green-200 rounded-md px-3 py-2">
                      <Check className="w-4 h-4" />
                      <span>Connection tested successfully</span>
                    </div>
                  </div>
                </div>

                {/* Schedule Configuration Section */}
                <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                  <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-semibold">
                        5
                      </div>
                      <h3 className="text-base font-semibold text-slate-900">Schedule</h3>
                    </div>
                    <button 
                      onClick={() => handleStepClick(4)}
                      className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Edit
                    </button>
                  </div>
                  <div className="px-6 py-5 space-y-4">
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">Frequency</span>
                        <p className="mt-1 text-sm text-slate-900 font-medium">Daily</p>
                      </div>
                      <div>
                        <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">Time</span>
                        <p className="mt-1 text-sm text-slate-900">9:00 AM</p>
                      </div>
                      <div>
                        <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">Timezone</span>
                        <p className="mt-1 text-sm text-slate-900">EST</p>
                      </div>
                    </div>
                    <div className="bg-blue-50 border border-blue-200 rounded-md p-4 flex items-start gap-3">
                      <span className="text-2xl">📅</span>
                      <div>
                        <p className="text-sm font-medium text-blue-900">Next Run</p>
                        <p className="text-sm text-blue-700 mt-1">Tomorrow at 9:00 AM EST</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Final Confirmation */}
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
                  <div className="flex gap-3">
                    <div className="flex-shrink-0">
                      <svg className="w-6 h-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-amber-900">Ready to Create Roster</h4>
                      <p className="text-sm text-amber-800 mt-1">
                        Please review all configurations above. Once created, this roster will be scheduled to run automatically and deliver files to your SFTP server.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <button
            onClick={handleBack}
            disabled={currentStep === 0}
            className={`
              px-6 py-2 rounded-md font-medium transition-colors
              ${currentStep === 0 
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-50'
              }
            `}
          >
            Back
          </button>
          
          <div className="flex gap-3">
            <button className="px-6 py-2 rounded-md font-medium text-slate-700 border border-slate-300 hover:bg-slate-50">
              Save Draft
            </button>
            
            {currentStep < steps.length - 1 ? (
              <button
                onClick={handleNext}
                className="px-6 py-2 rounded-md font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                {currentStep === 0 && 'Next: Build Query'}
                {currentStep === 1 && 'Preview SQL'}
                {currentStep === 2 && 'Next: Configure SFTP'}
                {currentStep === 3 && 'Next: Schedule'}
                {currentStep === 4 && 'Review Roster'}
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button className="px-8 py-2 rounded-md font-medium bg-green-600 text-white hover:bg-green-700 transition-colors flex items-center gap-2">
                <Check className="w-5 h-5" />
                Create Roster
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
