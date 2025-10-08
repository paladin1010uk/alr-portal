import 'server-only'
import { createRequire } from 'module'
const req = createRequire(import.meta.url)

// Resolve the absolute file path at runtime using Node's resolver.
// This avoids Turbopack's static path analysis.
const mondayPath =
  process.env.RLV_MONDAY_PATH || req.resolve('relove-shared/src/utils/mondayTools.js')

// Optional: quick debug once
// console.log('[monday-adapter] loading from', mondayPath)

// Use Node to require the resolved path (defer bundler analysis)
const monday = req(mondayPath)

export const {
  createMondayItem,
  createMondaySubitem,
  updateMondayItem,
  updateMondayColumn,
  getMondayItems,
  getMondayList,
  getMondayIds,
  getMondayRows,
  getMondayFullItem,
  getMondayFullItemRepeat,
  getMondaySubscribers,
  extractAllSubitemIds,
  getMondayFullItemWithSubitems,
  findMondayFullItemWithSubitems,
  findMondayFullItem,
  findMondayItemsByMirror,
  checkMondayChallenge,
  sendMondayNotification,
  createMondayUpdate,
  extractColumn,
  extractColumnSync,
  extractBookerId,
  extractLinkedItemIds,
  queryMondayPulse,
  getMondayusers,
  convertColumnValuesToObj,
  extractText,
  extractCountryCode,
} = monday
