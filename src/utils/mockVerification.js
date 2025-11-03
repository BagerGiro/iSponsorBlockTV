async function verifyDriverDocuments({ licenseImage, govIdImage }) {
  await new Promise(r => setTimeout(r, 700));
  if (!licenseImage || !govIdImage) return { ok: false, reason: 'missing_documents' };
  if (String(licenseImage).includes('bad') || String(govIdImage).includes('bad')) {
    return { ok: false, reason: 'documents_invalid' };
  }
  if (String(govIdImage).includes('criminal')) {
    return { ok: false, reason: 'background_failed' };
  }
  return { ok: true, verificationId: 'VERIF-' + Math.random().toString(36).slice(2,9) };
}

module.exports = { verifyDriverDocuments };
