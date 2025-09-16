import { TeamMember, Task } from '../types';

export const teamMembers: TeamMember[] = [
  { id: '1', name: 'Alice Johnson', avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1', color: '#3B82F6' },
  { id: '2', name: 'Bob Smith', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1', color: '#10B981' },
  { id: '3', name: 'Carol Davis', avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1', color: '#F59E0B' },
  { id: '4', name: 'David Wilson', avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1', color: '#EF4444' },
  { id: '5', name: 'Eva Brown', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1', color: '#8B5CF6' },
];

export const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Research for a podcast and video website',
    description: 'Conduct thorough research on podcast and video streaming platforms to understand user preferences and technical requirements.',
    status: 'todo',
    assignees: [teamMembers[0], teamMembers[1]],
    dueDate: '2025-01-08',
    label: 'Feature',
    priority: 'Medium',
    checklist: [
      { id: '1-1', text: 'Market research analysis', completed: true },
      { id: '1-2', text: 'User survey creation', completed: false },
      { id: '1-3', text: 'Competitor analysis', completed: false }
    ],
    attachments: [
      { id: '1-a1', name: 'research-plan.pdf', type: 'pdf', size: '2.3MB' },
      { id: '1-a2', name: 'survey-template.docx', type: 'doc', size: '1.1MB' }
    ],
    coverImage: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&dpr=1',
    createdAt: '2025-01-01T10:00:00Z',
    updatedAt: '2025-01-01T10:00:00Z'
  },
  {
    id: '2',
    title: 'Debug checkout process for the e-commerce website',
    description: 'Identify and fix issues in the checkout flow that are causing cart abandonment.',
    status: 'todo',
    assignees: [teamMembers[2], teamMembers[3]],
    dueDate: '2025-01-10',
    label: 'Bug',
    priority: 'High',
    checklist: [
      { id: '2-1', text: 'Reproduce the bug', completed: true },
      { id: '2-2', text: 'Analyze error logs', completed: true },
      { id: '2-3', text: 'Fix payment gateway issue', completed: false },
      { id: '2-4', text: 'Test on different browsers', completed: false }
    ],
    attachments: [
      { id: '2-a1', name: 'error-logs.txt', type: 'txt', size: '450KB' },
      { id: '2-a2', name: 'bug-report.pdf', type: 'pdf', size: '1.8MB' }
    ],
    coverImage: 'https://images.pexels.com/photos/4439901/pexels-photo-4439901.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&dpr=1',
    createdAt: '2025-01-02T09:30:00Z',
    updatedAt: '2025-01-02T09:30:00Z'
  },
  {
    id: '3',
    title: 'Design wireframes for the landing page revamp',
    description: 'Create detailed wireframes for the new landing page design that focuses on conversion optimization.',
    status: 'doing',
    assignees: [teamMembers[0], teamMembers[4]],
    dueDate: '2025-01-12',
    label: 'Feature',
    priority: 'Medium',
    checklist: [
      { id: '3-1', text: 'Research best practices', completed: true },
      { id: '3-2', text: 'Create low-fidelity wireframes', completed: true },
      { id: '3-3', text: 'Review with stakeholders', completed: false },
      { id: '3-4', text: 'Create high-fidelity mockups', completed: false }
    ],
    attachments: [
      { id: '3-a1', name: 'wireframes-v1.fig', type: 'fig', size: '12.5MB' }
    ],
    coverImage: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&dpr=1',
    createdAt: '2025-01-03T11:00:00Z',
    updatedAt: '2025-01-03T11:00:00Z'
  },
  {
    id: '4',
    title: 'Install and set up a marketing tool for team operations',
    description: 'Research, install, and configure a comprehensive marketing automation tool to streamline our campaigns.',
    status: 'doing',
    assignees: [teamMembers[1], teamMembers[2], teamMembers[3]],
    dueDate: '2025-01-14',
    label: 'Undefined',
    priority: 'Low',
    checklist: [
      { id: '4-1', text: 'Research available tools', completed: true },
      { id: '4-2', text: 'Compare pricing and features', completed: true },
      { id: '4-3', text: 'Get approval for budget', completed: true },
      { id: '4-4', text: 'Install and configure tool', completed: false },
      { id: '4-5', text: 'Train team members', completed: false }
    ],
    attachments: [
      { id: '4-a1', name: 'tool-comparison.xlsx', type: 'xlsx', size: '3.2MB' },
      { id: '4-a2', name: 'setup-guide.pdf', type: 'pdf', size: '5.1MB' }
    ],
    coverImage: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&dpr=1',
    createdAt: '2025-01-04T14:15:00Z',
    updatedAt: '2025-01-04T14:15:00Z'
  },
  {
    id: '5',
    title: 'Create and refine logo designs for the UI Brand',
    description: 'Develop multiple logo concepts and refine the selected design based on brand guidelines.',
    status: 'review',
    assignees: [teamMembers[4], teamMembers[0]],
    dueDate: '2025-01-05',
    label: 'Issue',
    priority: 'Medium',
    checklist: [
      { id: '5-1', text: 'Initial concepts', completed: true },
      { id: '5-2', text: 'Brand alignment review', completed: true },
      { id: '5-3', text: 'Client feedback incorporation', completed: false }
    ],
    attachments: [
      { id: '5-a1', name: 'logo-concepts.ai', type: 'ai', size: '8.7MB' }
    ],
    coverImage: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&dpr=1',
    createdAt: '2025-01-05T08:45:00Z',
    updatedAt: '2025-01-05T08:45:00Z'
  },
  {
    id: '6',
    title: 'Create an icon library for the project',
    description: 'Design a comprehensive icon library that maintains consistency across the entire application.',
    status: 'review',
    assignees: [teamMembers[2], teamMembers[4]],
    dueDate: '2025-01-08',
    label: 'Feature',
    priority: 'Low',
    checklist: [
      { id: '6-1', text: 'Define icon style guide', completed: true },
      { id: '6-2', text: 'Create core icons set', completed: true },
      { id: '6-3', text: 'Quality assurance review', completed: true },
      { id: '6-4', text: 'Export in multiple formats', completed: false }
    ],
    attachments: [
      { id: '6-a1', name: 'icon-library.fig', type: 'fig', size: '15.3MB' },
      { id: '6-a2', name: 'style-guide.pdf', type: 'pdf', size: '2.8MB' }
    ],
    coverImage: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&dpr=1',
    createdAt: '2025-01-06T13:20:00Z',
    updatedAt: '2025-01-06T13:20:00Z'
  },
  {
    id: '7',
    title: 'Create the Email Page layout and necessary components',
    description: 'Build responsive email template components for the marketing campaigns.',
    status: 'done',
    assignees: [teamMembers[1], teamMembers[3]],
    dueDate: '2025-01-03',
    label: 'Feature',
    priority: 'Medium',
    checklist: [
      { id: '7-1', text: 'Email template design', completed: true },
      { id: '7-2', text: 'Responsive layout coding', completed: true },
      { id: '7-3', text: 'Cross-client testing', completed: true },
      { id: '7-4', text: 'Final review and approval', completed: true }
    ],
    attachments: [
      { id: '7-a1', name: 'email-templates.html', type: 'html', size: '892KB' }
    ],
    coverImage: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&dpr=1',
    createdAt: '2025-01-07T10:30:00Z',
    updatedAt: '2025-01-07T10:30:00Z'
  },
  {
    id: '8',
    title: 'Enhance website usability feedback',
    description: 'Implement user feedback system to continuously improve website usability.',
    status: 'done',
    assignees: [teamMembers[0], teamMembers[2]],
    dueDate: '2025-01-14',
    label: 'Feature',
    priority: 'Low',
    checklist: [
      { id: '8-1', text: 'User feedback widget', completed: true },
      { id: '8-2', text: 'Analytics integration', completed: true },
      { id: '8-3', text: 'Reporting dashboard', completed: true }
    ],
    attachments: [
      { id: '8-a1', name: 'feedback-system.js', type: 'js', size: '156KB' }
    ],
    coverImage: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&dpr=1',
    createdAt: '2025-01-08T16:45:00Z',
    updatedAt: '2025-01-08T16:45:00Z'
  }
];