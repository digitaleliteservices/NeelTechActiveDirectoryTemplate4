import React, { useState } from 'react';
import { ChevronDown, BookOpen } from 'lucide-react';

const Syllabus = () => {
  const [activeModule, setActiveModule] = useState(null);

  const modules = [
    {
      title: 'Installation and Configuration of Active Directory',
      details: `Learning Objective:
Learn how to install Windows Server and perform essential Active Directory configuration tasks.

Topics Covered:
• Windows Server installation methods
• GUI vs Server Core installation
• Post-installation configuration
• Managing server roles and features
• Installation of Active Directory Domain Services`
    },
    {
      title: 'Domain Controllers and Forest Structure',
      details: `Learning Objective:
Understand Active Directory architecture, domain controllers, and forest structures.

Topics Covered:
• Active Directory concepts
• Domain Controllers (DC) and Read-Only Domain Controllers (RODC)
• Forests, Domains, and Organizational Units (OU)
• FSMO roles and placement
• Global Catalog (GC) servers`
    },
    {
      title: 'User, Group, and OU Management',
      details: `Learning Objective:
Efficiently manage users, groups, and organizational units in an enterprise environment.

Topics Covered:
• User and computer accounts
• Group types (Security vs Distribution) and scopes (Domain Local, Global, Universal)
• OU creation and management
• Delegation of control
• User and Group best practices`
    },
    {
      title: 'Group Policy Configuration',
      details: `Learning Objective:
Centralize management and security using Group Policy Objects (GPOs).

Topics Covered:
• Group Policy basics and processing order
• Creating and linking GPOs
• Inheritance, enforcement, and filtering
• Common security and desktop policies
• Troubleshooting Group Policy issues`
    },
    {
      title: 'DNS and DHCP Configuration',
      details: `Learning Objective:
Configure and manage critical network services integrated with Active Directory.

Topics Covered:
• DNS fundamentals and AD integration
• Forward and reverse lookup zones
• DHCP scopes, reservations, and failover
• IP address management (IPAM)
• Name resolution troubleshooting`
    },
    {
      title: 'Active Directory Sites and Services',
      details: `Learning Objective:
Manage replication and network traffic across multiple physical locations.

Topics Covered:
• Site and subnet configuration
• Site links and bridgehead servers
• Active Directory replication process
• Managing inter-site and intra-site replication
• Troubleshooting replication latency`
    },
    {
      title: 'File and Folder Security',
      details: `Learning Objective:
Secure organizational data using NTFS and Share permissions.

Topics Covered:
• NTFS vs Share permissions
• Permission inheritance and effective access
• Auditing file and folder access
• Dynamic Access Control (DAC)
• Best practices for file server security`
    },
    {
      title: 'Backup and Restore of Active Directory',
      details: `Learning Objective:
Implement disaster recovery strategies for Active Directory.

Topics Covered:
• Windows Server Backup configuration
• System State backup and recovery
• Authoritative vs Non-authoritative restore
• Active Directory Recycle Bin
• Disaster recovery planning`
    },
    {
      title: 'FSMO Roles and Operations',
      details: `Learning Objective:
Master the Flexible Single Master Operation (FSMO) roles.

Topics Covered:
• Schema Master and Domain Naming Master
• PDC Emulator, RID Master, and Infrastructure Master
• Seizing and transferring FSMO roles
• High availability for domain roles
• Monitoring role health`
    },
    {
      title: 'Server Virtualization Basics',
      details: `Learning Objective:
Understand the fundamentals of hosting Active Directory on virtualized environments.

Topics Covered:
• Virtualization concepts with Hyper-V
• Creating and managing virtual Domain Controllers
• Snapshot/Checkpoint best practices for DCs
• Virtual switch configuration
• Resource management for virtual servers`
    },
    {
      title: 'Troubleshooting Active Directory Issues',
      details: `Learning Objective:
Diagnose and resolve common Active Directory and network issues.

Topics Covered:
• Using DCDIAG and Netdom tools
• Event Viewer analysis
• Performance Monitor for AD
• Troubleshooting authentication failures
• Connectivity and name resolution issues`
    },
    {
      title: 'PowerShell for AD Administration',
      details: `Learning Objective:
Automate repetitive administrative tasks using PowerShell.

Topics Covered:
• PowerShell basics for AD
• Cmdlets for user and group management
• Bulk operations with CSV imports
• Writing automation scripts
• Best practices for secure scripting`
    }
  ];

  return (
    <section id="syllabus" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-200 text-blue-700 text-xs font-bold mb-4">
            <BookOpen size={14} />
            MASTER THE CORE
          </div>

          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
            Comprehensive Syllabus
          </h2>

          <p className="text-slate-500 max-w-6xl mx-auto text-lg leading-relaxed">
            Neel Technologies offers one of the most practical and career-oriented<span className="font-bold text-[#005DAA]"> Active Directory courses in Bangalore.</span> Our course covers essential and advanced topics required for <span className='font-bold text-[#F39200]'>real-world IT infrastructure management.</span> The training is suitable for beginners as well as experienced professionals looking to upgrade their skills.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {modules.map((module, idx) => (
            <div key={idx} className="border rounded-2xl bg-white">
              <button
                onClick={() =>
                  setActiveModule(activeModule === idx ? null : idx)
                }
                className="w-full flex items-center justify-between p-5 md:p-6 text-left"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center">
                    {String(idx + 1).padStart(2, '0')}
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm md:text-base">
                    {module.title}
                  </h4>
                </div>

                <ChevronDown
                  className={`transition-transform duration-300 ${
                    activeModule === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  activeModule === idx
                    ? 'max-h-[500px] opacity-100'
                    : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-6">
                  <div className="bg-slate-50 rounded-xl p-5 text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                    {module.details}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Syllabus;
