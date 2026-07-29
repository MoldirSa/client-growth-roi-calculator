import { db } from '../db.js';

export interface AuditInput {
  entityType: string;
  entityId: string;
  action: string;
  payload?: unknown;
  actorName: string;
}

export const writeAuditEvent = async ({ entityType, entityId, action, payload, actorName }: AuditInput) => {
  await db.auditEvent.create({
    data: {
      entityType,
      entityId,
      action,
      payload: JSON.stringify(payload ?? {}),
      actorName,
    },
  });
};
