export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const cik = searchParams.get("cik");

  try {
    const res = await fetch(
      `https://data.sec.gov/api/xbrl/companyfacts/CIK${cik}.json`,
      {
        headers: {
          "User-Agent": "FinScopeAtlas abhishek@email.com",
        },
      }
    );

    const data = await res.json();

    return Response.json(data);
  } catch (err) {
    return Response.json({ error: "Failed" }, { status: 500 });
  }
}