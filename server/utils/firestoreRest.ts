/**
 * Sunucu tarafı Firestore REST okuma (sitemap için).
 * Public read kuralları açıksa API key olmadan da çalışır.
 */
const PROJECT_ID = "semanur-tufan-a85df";

type FirestoreValue = {
  stringValue?: string;
  integerValue?: string;
  doubleValue?: number;
  booleanValue?: boolean;
  timestampValue?: string;
  mapValue?: { fields?: Record<string, FirestoreValue> };
  arrayValue?: { values?: FirestoreValue[] };
};

function fieldValue(fields: Record<string, FirestoreValue> | undefined, key: string) {
  const v = fields?.[key];
  if (!v) return undefined;
  if (v.stringValue != null) return v.stringValue;
  if (v.integerValue != null) return Number(v.integerValue);
  if (v.doubleValue != null) return v.doubleValue;
  if (v.booleanValue != null) return v.booleanValue;
  if (v.timestampValue != null) return v.timestampValue;
  return undefined;
}

export async function listFirestoreDocs(collection: string): Promise<Array<{ id: string; fields: Record<string, unknown> }>> {
  try {
    const url = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents/${collection}?pageSize=300`;
    const res = await fetch(url);
    if (!res.ok) return [];
    const data = (await res.json()) as {
      documents?: Array<{ name: string; fields?: Record<string, FirestoreValue> }>;
    };
    return (data.documents || []).map((doc) => {
      const id = doc.name.split("/").pop() || "";
      const fields: Record<string, unknown> = {};
      for (const key of Object.keys(doc.fields || {})) {
        fields[key] = fieldValue(doc.fields, key);
      }
      return { id, fields };
    });
  } catch {
    return [];
  }
}
