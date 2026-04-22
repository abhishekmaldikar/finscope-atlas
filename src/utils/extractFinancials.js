export const extractMetric = (data, metric) => {
  const arr = data?.facts?.["us-gaap"]?.[metric]?.units?.USD || [];

  const filtered = arr.filter((i) => i.fp === "FY");

  const mapped = filtered.map((i) => ({
    year: Number(i.fy),
    value: i.val,
  }));

  const sorted = mapped.sort((a, b) => a.year - b.year);

  const unique = Array.from(
    new Map(sorted.map((item) => [item.year, item])).values()
  );

  return unique;
};