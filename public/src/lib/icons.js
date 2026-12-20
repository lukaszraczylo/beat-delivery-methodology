import {
  faArrowRight, faArrowsRotate, faBrain, faChartLine, faCircleQuestion, faComments,
  faDiagramProject, faFileLines, faFlag, faFlask, faHammer, faHandsHelping, faHandshake,
  faHeart, faLeaf, faPen, faSeedling, faShieldHalved, faSpa, faStar, faTriangleExclamation,
  faUserCheck, faUserShield
} from '@fortawesome/free-solid-svg-icons'

const ICONS = {
  'fa-arrows-rotate': faArrowsRotate,
  'fa-brain': faBrain,
  'fa-chart-line': faChartLine,
  'fa-circle-question': faCircleQuestion,
  'fa-comments': faComments,
  'fa-exclamation-triangle': faTriangleExclamation,
  'fa-file-alt': faFileLines,
  'fa-flag': faFlag,
  'fa-flask': faFlask,
  'fa-hammer': faHammer,
  'fa-hands-helping': faHandsHelping,
  'fa-handshake': faHandshake,
  'fa-heart': faHeart,
  'fa-leaf': faLeaf,
  'fa-pen': faPen,
  'fa-project-diagram': faDiagramProject,
  'fa-seedling': faSeedling,
  'fa-shield-alt': faShieldHalved,
  'fa-spa': faSpa,
  'fa-star': faStar,
  'fa-user-check': faUserCheck,
  'fa-user-shield': faUserShield
}

/** Resolve a data-file class string such as "fas fa-brain" to an icon definition. */
export const iconFor = (classString) => {
  const name = String(classString).split(/\s+/).find((part) => part in ICONS)
  return name ? ICONS[name] : faStar
}

export { faArrowRight }
