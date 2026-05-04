export const kpiMock = [
  { id: '1', label: 'Projets actifs', value: '24', delta: '+12 %', positive: true },
  { id: '2', label: 'Contacts CRM', value: '1 842', delta: '+4 %', positive: true },
  { id: '3', label: 'Rapports générés', value: '96', delta: '-2 %', positive: false },
  { id: '4', label: 'Temps moyen de réponse', value: '128 ms', delta: '-8 %', positive: true },
];

export const chartSeriesMock = [
  { label: 'Jan', value: 42 },
  { label: 'Fév', value: 55 },
  { label: 'Mar', value: 48 },
  { label: 'Avr', value: 72 },
  { label: 'Mai', value: 68 },
  { label: 'Juin', value: 84 },
];

export const modulesMock = [
  {
    id: 'm1',
    title: 'Gestion de projet',
    desc: 'Kanban, jalons et suivi des livrables en un seul endroit.',
    accent: 'from-[#007BFF] to-[#40E0D0]',
  },
  {
    id: 'm2',
    title: 'CRM intégré',
    desc: 'Pipeline commercial, historique des interactions et relances.',
    accent: 'from-[#7B1FA2] to-[#007BFF]',
  },
  {
    id: 'm3',
    title: 'Reporting',
    desc: 'Tableaux de bord exportables et indicateurs personnalisables.',
    accent: 'from-[#40E0D0] to-[#7B1FA2]',
  },
];

export const activityMock = [
  { id: 'a1', text: "Nouveau rapport exporté par l'équipe Finance", time: 'Il y a 12 min' },
  { id: 'a2', text: 'Mise à jour des permissions pour le groupe Marketing', time: 'Il y a 34 min' },
  { id: 'a3', text: 'Synchronisation CRM terminée (428 enregistrements)', time: 'Il y a 1 h' },
  { id: 'a4', text: 'Module Projets : sprint clôturé avec 18 tickets', time: 'Il y a 2 h' },
];
