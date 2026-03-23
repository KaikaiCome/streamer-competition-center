export const tournaments = [
  {
    id: 1,
    name: '大司马杯',
    icon: '👑',
    description: '民间顶级赛事',
    totalPrize: 100000,
    stages: [
      {
        id: 1,
        name: '小组赛',
        status: 'completed',
        groups: [
          {
            id: 'A',
            name: 'A组',
            players: [
              { id: 1, name: 'XiaoQ', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=XiaoQ', score: 25, wins: 8, losses: 1, rank: 1, qualified: true },
              { id: 2, name: 'Mlxg', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mlxg', score: 22, wins: 7, losses: 2, rank: 2, qualified: true },
              { id: 3, name: 'Uzi', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Uzi', score: 18, wins: 6, losses: 3, rank: 3, qualified: false },
              { id: 4, name: 'Jiejie', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jiejie', score: 15, wins: 5, losses: 4, rank: 4, qualified: false },
              { id: 5, name: 'Meiko', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Meiko', score: 12, wins: 4, losses: 5, rank: 5, qualified: false },
              { id: 6, name: 'Knight', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Knight', score: 10, wins: 3, losses: 6, rank: 6, qualified: false },
              { id: 7, name: '369', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=369', score: 6, wins: 2, losses: 7, rank: 7, qualified: false },
              { id: 8, name: 'Bin', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bin', score: 3, wins: 1, losses: 8, rank: 8, qualified: false }
            ]
          },
          {
            id: 'B',
            name: 'B组',
            players: [
              { id: 9, name: 'Bin', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bin2', score: 24, wins: 8, losses: 1, rank: 1, qualified: true },
              { id: 10, name: '369', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=3692', score: 21, wins: 7, losses: 2, rank: 2, qualified: true },
              { id: 11, name: 'Knight', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Knight2', score: 18, wins: 6, losses: 3, rank: 3, qualified: false },
              { id: 12, name: 'Wayward', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Wayward', score: 15, wins: 5, losses: 4, rank: 4, qualified: false },
              { id: 13, name: 'Mark', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mark', score: 12, wins: 4, losses: 5, rank: 5, qualified: false },
              { id: 14, name: 'Missing', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Missing', score: 9, wins: 3, losses: 6, rank: 6, qualified: false },
              { id: 15, name: 'Crisp', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Crisp', score: 6, wins: 2, losses: 7, rank: 7, qualified: false },
              { id: 16, name: 'Huan', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Huan', score: 3, wins: 1, losses: 8, rank: 8, qualified: false }
            ]
          }
        ]
      },
      {
        id: 2,
        name: '淘汰赛',
        status: 'completed',
        matches: [
          {
            id: 'qf1',
            round: '1/4决赛',
            player1: { name: 'XiaoQ', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=XiaoQ', score: 2 },
            player2: { name: '369', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=3692', score: 0 },
            winner: 'XiaoQ'
          },
          {
            id: 'qf2',
            round: '1/4决赛',
            player1: { name: 'Mlxg', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mlxg', score: 2 },
            player2: { name: 'Bin', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bin2', score: 1 },
            winner: 'Mlxg'
          },
          {
            id: 'qf3',
            round: '1/4决赛',
            player1: { name: 'Uzi', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Uzi', score: 2 },
            player2: { name: 'Jiejie', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jiejie', score: 0 },
            winner: 'Uzi'
          },
          {
            id: 'qf4',
            round: '1/4决赛',
            player1: { name: 'Meiko', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Meiko', score: 1 },
            player2: { name: 'Knight', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Knight2', score: 2 },
            winner: 'Knight'
          },
          {
            id: 'sf1',
            round: '半决赛',
            player1: { name: 'XiaoQ', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=XiaoQ', score: 2 },
            player2: { name: 'Mlxg', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mlxg', score: 1 },
            winner: 'XiaoQ'
          },
          {
            id: 'sf2',
            round: '半决赛',
            player1: { name: 'Uzi', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Uzi', score: 2 },
            player2: { name: 'Knight', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Knight2', score: 0 },
            winner: 'Uzi'
          },
          {
            id: 'f1',
            round: '决赛',
            player1: { name: 'XiaoQ', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=XiaoQ', score: 3 },
            player2: { name: 'Uzi', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Uzi', score: 2 },
            winner: 'XiaoQ'
          }
        ]
      }
    ],
    winner: { name: 'XiaoQ', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=XiaoQ' },
    players: []
  },
  {
    id: 2,
    name: '陈泽杯',
    icon: '🎖️',
    description: '新锐挑战赛',
    totalPrize: 80000,
    stages: [
      {
        id: 1,
        name: '小组赛',
        status: 'completed',
        groups: [
          {
            id: 'A',
            name: 'A组',
            players: [
              { id: 1, name: 'Jiejie', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jiejie', score: 24, wins: 8, losses: 1, rank: 1, qualified: true },
              { id: 2, name: 'Meiko', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Meiko', score: 21, wins: 7, losses: 2, rank: 2, qualified: true },
              { id: 3, name: 'XiaoQ', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=XiaoQ', score: 18, wins: 6, losses: 3, rank: 3, qualified: false },
              { id: 4, name: 'Mlxg', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mlxg', score: 15, wins: 5, losses: 4, rank: 4, qualified: false },
              { id: 5, name: 'Uzi', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Uzi', score: 12, wins: 4, losses: 5, rank: 5, qualified: false },
              { id: 6, name: 'Knight', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Knight', score: 9, wins: 3, losses: 6, rank: 6, qualified: false },
              { id: 7, name: '369', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=369', score: 6, wins: 2, losses: 7, rank: 7, qualified: false },
              { id: 8, name: 'Bin', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bin', score: 3, wins: 1, losses: 8, rank: 8, qualified: false }
            ]
          }
        ]
      },
      {
        id: 2,
        name: '淘汰赛',
        status: 'completed',
        matches: [
          {
            id: 'sf1',
            round: '半决赛',
            player1: { name: 'Jiejie', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jiejie', score: 2 },
            player2: { name: 'Meiko', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Meiko', score: 1 },
            winner: 'Jiejie'
          },
          {
            id: 'f1',
            round: '决赛',
            player1: { name: 'Jiejie', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jiejie', score: 3 },
            player2: { name: 'Meiko', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Meiko', score: 1 },
            winner: 'Jiejie'
          }
        ]
      }
    ],
    winner: { name: 'Jiejie', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jiejie' },
    players: []
  },
  {
    id: 3,
    name: 'PDD杯',
    icon: '🦈',
    description: '娱乐明星赛',
    totalPrize: 150000,
    stages: [
      {
        id: 1,
        name: '小组赛',
        status: 'completed',
        groups: [
          {
            id: 'A',
            name: 'A组',
            players: [
              { id: 1, name: 'Mlxg', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mlxg', score: 25, wins: 8, losses: 0, rank: 1, qualified: true },
              { id: 2, name: 'Uzi', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Uzi', score: 22, wins: 7, losses: 1, rank: 2, qualified: true },
              { id: 3, name: 'XiaoQ', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=XiaoQ', score: 18, wins: 6, losses: 2, rank: 3, qualified: false },
              { id: 4, name: 'Jiejie', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jiejie', score: 15, wins: 5, losses: 3, rank: 4, qualified: false }
            ]
          }
        ]
      },
      {
        id: 2,
        name: '淘汰赛',
        status: 'completed',
        matches: [
          {
            id: 'sf1',
            round: '半决赛',
            player1: { name: 'Mlxg', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mlxg', score: 2 },
            player2: { name: 'Uzi', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Uzi', score: 0 },
            winner: 'Mlxg'
          },
          {
            id: 'f1',
            round: '决赛',
            player1: { name: 'Mlxg', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mlxg', score: 3 },
            player2: { name: 'XiaoQ', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=XiaoQ', score: 2 },
            winner: 'Mlxg'
          }
        ]
      }
    ],
    winner: { name: 'Mlxg', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mlxg' },
    players: []
  },
  {
    id: 4,
    name: '赏金赛',
    icon: '💰',
    description: '每日赏金挑战',
    totalPrize: 2500,
    stages: [
      {
        id: 1,
        name: '排位赛',
        status: 'completed',
        groups: [
          {
            id: 'A',
            name: '排位赛',
            players: [
              { id: 1, name: 'XiaoQ', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=XiaoQ', score: 28, wins: 9, losses: 0, rank: 1, qualified: false },
              { id: 2, name: 'Meiko', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Meiko', score: 24, wins: 8, losses: 1, rank: 2, qualified: false },
              { id: 3, name: 'Uzi', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Uzi', score: 21, wins: 7, losses: 2, rank: 3, qualified: false },
              { id: 4, name: 'Mlxg', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mlxg', score: 18, wins: 6, losses: 3, rank: 4, qualified: false }
            ]
          }
        ]
      }
    ],
    winner: { name: 'XiaoQ', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=XiaoQ' },
    players: []
  }
];
