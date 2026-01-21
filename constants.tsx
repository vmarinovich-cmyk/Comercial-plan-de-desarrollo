
import { Milestone, SuccessStory, TimelineEvent } from './types';

export const COLORS = {
  primary: '#2563eb', // Professional Blue
  secondary: '#7c3aed', // Talent Violet
  accent: '#ec4899',
  dark: '#0f172a',
  light: '#f8fafc',
};

export const MILESTONES: Milestone[] = [
  {
    level: 'ANALISTA COMERCIAL',
    timeInPosition: 'De 1 a 3 años',
    education: 'Estudiante',
    objectives: '100% Descripción de puesto',
    performance: '3.0+',
  },
  {
    level: 'JUNIOR',
    timeInPosition: 'De 1 a 3 años',
    education: 'Estudiante',
    objectives: '100% Descripción de puesto',
    performance: '3.0+',
  },
  {
    level: 'SEMI SR',
    timeInPosition: 'De 3 a 5 años',
    education: 'Graduado',
    objectives: 'Indiv + Gestión',
    performance: '3.2+',
  },
  {
    level: 'SR',
    timeInPosition: '+ de 5 años',
    education: 'Graduado',
    objectives: 'Indiv + Gestión',
    performance: '3.4+',
  },
  {
    level: 'ESPECIALISTA',
    timeInPosition: 'Sujeto a vacante',
    education: 'Especialización',
    objectives: 'Proyectos + Indiv',
    performance: '3.5+',
  },
  {
    level: 'LÍDER',
    timeInPosition: 'Sujeto a diseño org.',
    education: 'Postgrado',
    objectives: 'Área + Proyectos',
    performance: '3.5+',
  }
];

export const TIMELINE: TimelineEvent[] = [
  { month: 'Agosto', title: 'Evaluación de Desempeño', description: 'Calibraciones y relevamiento de estructura.' },
  { month: 'Septiembre', title: 'Talent Review', description: 'Instancia formal de planificación de promociones.' },
  { month: 'Octubre', title: 'Devolución y Promociones', description: 'Feedback formal y cambios de seniority.' },
  { month: 'Noviembre', title: 'Plan de Acción', description: 'Carga de objetivos en Perfomap.' },
  { month: 'Febrero', title: 'One to One', description: 'Seguimiento de experiencia del colaborador en cuanto a su rol, empresa y equipo' },
  { month: 'Marzo', title: 'Seguimiento y cambios', description: 'Seguimiento de plan de acción y promociones.' },
  { month: 'Julio', title: 'Auto-evaluación', description: 'Entrevista de expectativa para el próximo ciclo.' },
];

export const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: 1,
    name: 'Ignacio Ambros',
    image: '',
    steps: [
      { position: 'Gerente Comercial', from: '01.09.2020', to: 'Actualidad' },
      { position: 'Gerente Comercial Grandes Cuentas', from: '01.09.2017', to: '31.08.2020' },
      { position: 'Coordinador Grandes cuentas', from: '01.01.2016', to: '31.08.2017' },
      { position: 'Asesor Comercial', from: '01.08.2012', to: '31.12.2015' },
      { position: 'Ejecutivo Cuentas', from: '01.12.2012', to: '31.07.2012' },
      { position: 'Analista de Logística', from: '19.01.2009', to: '30.11.2011' },
    ]
  },
  {
    id: 6,
    name: 'Rodrigo Belbey',
    image: '',
    steps: [
      { position: 'Líder Comercial', from: '01.11.2023', to: 'Actualidad' },
      { position: 'Asesor Comercial', from: '01.11.2020', to: '31.10.2023' },
      { position: 'Analista Comercial', from: '01.03.2019', to: '31.10.2020' },
      { position: 'Analista Cuentas', from: '01.04.2018', to: '29.02.2019' },
      { position: 'Analista Administrativo Acopio', from: '01.08.2016', to: '01.03.2018' },
    ]
  },
  {
    id: 3,
    name: 'Nicolas Rossi',
    image: '',
    steps: [
      { position: 'Líder Exportación', from: '01.11.2024', to: 'Actualidad' },
      { position: 'Operador Mercado Int y Exp', from: '01.04.2023', to: '31.11.2024' },
      { position: 'Operador Comercial', from: '01.10.2018', to: '31.03.2023' },
      { position: 'Analista Cuentas', from: '13.04.2015', to: '30.01.2018' },
    ]
  },
  {
    id: 4,
    name: 'Augusto Theiler*',
    image: '',
    steps: [
      { position: 'Lider Cuentas Claves', from: '01.08.2022', to: 'Actualidad' },
      { position: 'Asesor Comercial', from: '14.08.2017', to: '31.07.2022' },
    ]
  },
  {
    id: 2,
    name: 'Patricio Laborde',
    image: '',
    steps: [
      { position: 'Operador Mercado Int y Exp', from: '01.11.2024', to: 'Actualidad' },
      { position: 'Analista Logistica', from: '01.12.2022', to: '31.10.2024' },
    ]
  },
  {
    id: 5,
    name: 'Gaston Colombres',
    image: '',
    steps: [
      { position: 'Asesor Comercial', from: '01.11.2020', to: 'Actualidad' },
      { position: 'Analista Cuentas', from: '03.12.2018', to: '03.12.2018' },
    ]
  }
];
