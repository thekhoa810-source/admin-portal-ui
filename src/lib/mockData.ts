// Mock data generators for the Robot Command Center

export interface Robot {
  id: string;
  name: string;
  status: 'online' | 'working' | 'idle' | 'charging' | 'error';
  location: string;
  showroom: string;
  battery: number;
  task: string;
  uptime: number;
  position: { x: number; y: number };
}

export interface Customer {
  id: string;
  type: 'first-visit' | 'returning';
  timeInShowroom: number;
  intentScore: number;
  vehicleInterest: string;
  status: 'high-interest' | 'browsing' | 'hesitant';
  journeySteps: Array<{ time: string; action: string; location: string }>;
}

const robotNames = [
  'Amy', 'Bob', 'Charlie', 'David', 'Emma', 'Frank', 'Grace', 'Henry',
  'Iris', 'Jack', 'Kate', 'Leo', 'Mia', 'Noah', 'Olivia', 'Paul',
  'Quinn', 'Rose', 'Sam', 'Tina', 'Uma', 'Victor', 'Wendy', 'Xavier'
];

const locations = [
  'HN1-Hall', 'HN1-Tasco9', 'HN1-Tasco8', 'HN1-Tasco7', 'HN1-Entrance', 'HN1-Charge',
  'HN2-Hall', 'HN2-Tasco9', 'HN2-Tasco8', 'HN2-Tasco7', 'HN2-Entrance', 'HN2-Charge',
  'HCM1-Hall', 'HCM1-Tasco9', 'HCM1-Tasco8', 'HCM1-Tasco7', 'HCM1-Entrance', 'HCM1-Charge'
];

const tasks = [
  'Idle',
  'Consulting Customer',
  'Patrol',
  'Charging',
  'Answering Questions',
  'Product Demo',
  'Guiding Customer',
  'Error'
];

export function generateRobots(count: number = 150): Robot[] {
  const robots: Robot[] = [];
  
  for (let i = 1; i <= count; i++) {
    const statusRandom = Math.random();
    let status: Robot['status'];
    let task: string;
    
    // Weighted distribution
    if (statusRandom < 0.75) {
      status = 'idle';
      task = 'Idle';
    } else if (statusRandom < 0.85) {
      status = 'working';
      task = tasks[Math.floor(Math.random() * (tasks.length - 2)) + 1];
    } else if (statusRandom < 0.92) {
      status = 'charging';
      task = 'Charging';
    } else if (statusRandom < 0.97) {
      status = 'online';
      task = 'Idle';
    } else {
      status = 'error';
      task = 'Error';
    }
    
    robots.push({
      id: `R${String(i).padStart(3, '0')}`,
      name: robotNames[i % robotNames.length] + (i > robotNames.length ? Math.floor(i / robotNames.length) : ''),
      status,
      location: locations[Math.floor(Math.random() * locations.length)],
      showroom: ['HN1', 'HN2', 'HCM1'][Math.floor(Math.random() * 3)],
      battery: status === 'charging' ? Math.floor(Math.random() * 50) + 20 : Math.floor(Math.random() * 40) + 60,
      task,
      uptime: Math.random() * 10 + 89,
      position: {
        x: Math.random() * 800,
        y: Math.random() * 400
      }
    });
  }
  
  return robots;
}

export function generateCustomers(count: number = 25): Customer[] {
  const customers: Customer[] = [];
  const vehicles = ['Tasco9', 'Tasco8', 'Tasco7', 'Tasco6', 'Tasco5'];
  
  for (let i = 1; i <= count; i++) {
    const intentScore = Math.floor(Math.random() * 100);
    let status: Customer['status'];
    
    if (intentScore > 75) status = 'high-interest';
    else if (intentScore > 40) status = 'browsing';
    else status = 'hesitant';
    
    const timeInShowroom = Math.floor(Math.random() * 45) + 5;
    
    customers.push({
      id: `C${String(i).padStart(4, '0')}`,
      type: Math.random() > 0.7 ? 'returning' : 'first-visit',
      timeInShowroom,
      intentScore,
      vehicleInterest: vehicles[Math.floor(Math.random() * vehicles.length)],
      status,
      journeySteps: [
        { time: '14:20', action: 'Entered', location: 'Entrance' },
        { time: '14:22', action: 'Greeted by Robot', location: 'Hall' },
        { time: '14:23', action: 'Viewing', location: vehicles[Math.floor(Math.random() * vehicles.length)] + ' Display' },
        { time: '14:25', action: 'Conversing', location: vehicles[Math.floor(Math.random() * vehicles.length)] + ' Display' }
      ]
    });
  }
  
  return customers;
}

export function getFleetStatusCounts(robots: Robot[]) {
  return {
    online: robots.filter(r => r.status === 'online').length,
    working: robots.filter(r => r.status === 'working').length,
    idle: robots.filter(r => r.status === 'idle').length,
    charging: robots.filter(r => r.status === 'charging').length,
    error: robots.filter(r => r.status === 'error').length,
    total: robots.length
  };
}

export function getHourlyTraffic() {
  const hours = [];
  for (let i = 8; i <= 20; i++) {
    hours.push({
      hour: `${i}:00`,
      customers: Math.floor(Math.random() * 60) + 20 + (i >= 14 && i <= 17 ? 40 : 0)
    });
  }
  return hours;
}

export function getVehiclePerformance() {
  return [
    { vehicle: 'Tasco9', interest: 42, sales: 38, conversionRate: 4.2 },
    { vehicle: 'Tasco8', interest: 35, sales: 32, conversionRate: 3.8 },
    { vehicle: 'Tasco7', interest: 18, sales: 14, conversionRate: 3.2 },
    { vehicle: 'Tasco6', interest: 5, sales: 3, conversionRate: 2.5 }
  ];
}

export function getTopQuestions() {
  return [
    { question: 'Giá xe bao nhiêu?', count: 3847, satisfaction: 4.5 },
    { question: 'Tầm hoạt động bao xa?', count: 2934, satisfaction: 4.7 },
    { question: 'Thời gian sạc bao lâu?', count: 2456, satisfaction: 4.6 },
    { question: 'Bảo hành như thế nào?', count: 1823, satisfaction: 4.3 },
    { question: 'Có hỗ trợ vay không?', count: 1567, satisfaction: 4.4 }
  ];
}
