export function assembleSupports({
  pattern,
  supportOptions,
  bundleTemplates,
}) {
  if (!pattern || !pattern.id) {
    throw new Error("Invalid crisis pattern provided to support assembler");
  }

  // Find bundle template for this pattern
  const bundle = bundleTemplates.find(
    (b) => b.patternId === pattern.id
  );

  if (!bundle) {
    throw new Error(
      `No bundle template found for pattern ${pattern.id}`
    );
  }

  const orderedSupportIds = bundle.supportOrder;

  // Filter supports that apply to this pattern
  const applicableSupports = supportOptions.filter((support) =>
    support.appliesToPatterns.includes(pattern.id)
  );

  // Assemble ordered supports
  const assembledSupports = [];

  for (const supportId of orderedSupportIds) {
    const support = applicableSupports.find(
      (s) => s.id === supportId
    );

    if (!support) continue; // Safe skip, no hallucination

    assembledSupports.push({
      id: support.id,
      type: support.type,
      title: support.title,
      firstStep: support.firstStep,
      documents: support.documents || [],
      notes: support.notes || "",
    });
  }

  return assembledSupports;
}
