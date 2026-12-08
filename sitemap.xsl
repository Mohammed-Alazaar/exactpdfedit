<?xml version="1.0" encoding="UTF-8"?>
<!-- Makes /sitemap.xml readable in a browser. Search engines ignore this file. -->
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:s="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
<xsl:output method="html" encoding="UTF-8" indent="yes"/>
<xsl:template match="/">
<html lang="en">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<meta name="robots" content="noindex"/>
<title>Sitemap · ExactPDFEdit</title>
<style>
:root{color-scheme:dark}
*{box-sizing:border-box}
body{margin:0;background:#1c1d1f;color:#ecebe8;font:15px/1.5 "IBM Plex Sans",system-ui,-apple-system,Segoe UI,sans-serif}
.wrap{max-width:1100px;margin:0 auto;padding:32px max(4vw,16px) 64px}
.brand{display:inline-flex;align-items:center;gap:10px;color:#ecebe8;text-decoration:none;font-weight:600;font-size:18px}
.brand b{display:grid;place-items:center;width:32px;height:32px;border-radius:8px;background:#d33a2c;color:#fff}
.brand i{font-style:normal;color:#d33a2c}
h1{font-size:30px;margin:28px 0 6px}
p.lede{color:#a7a5a0;margin:0 0 24px}
.count{display:inline-block;background:#2a1b19;color:#f0a59c;border:1px solid #5a2b25;border-radius:999px;padding:2px 10px;font-size:13px;margin-inline-start:8px;vertical-align:middle}
table{width:100%;border-collapse:collapse;background:#232427;border:1px solid #3a3c40;border-radius:12px;overflow:hidden}
th,td{text-align:left;padding:10px 14px;border-bottom:1px solid #313337;vertical-align:top}
th{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:#a7a5a0;background:#26282b}
tr:last-child td{border-bottom:0}
tr:hover td{background:#292b2e}
td a{color:#ecebe8;text-decoration:none;word-break:break-all}
td a:hover{color:#d33a2c;text-decoration:underline}
.lang a{display:inline-block;font-size:12px;border:1px solid #3a3c40;border-radius:6px;padding:0 6px;margin:0 4px 4px 0;color:#a7a5a0}
.lang a:hover{border-color:#d33a2c;color:#ecebe8;text-decoration:none}
.date{white-space:nowrap;color:#a7a5a0}
@media (max-width:700px){th:nth-child(3),td:nth-child(3){display:none}}
</style>
</head>
<body>
<div class="wrap">
  <a class="brand" href="/"><b>T</b><span>Exact<i>PDF</i>Edit</span></a>
  <h1>Sitemap <span class="count"><xsl:value-of select="count(s:urlset/s:url)"/> URLs</span></h1>
  <p class="lede">This is the XML sitemap that search engines read. It updates automatically when pages or blog posts are added.</p>
  <table>
    <thead><tr><th>Page</th><th>Last updated</th><th>Languages</th></tr></thead>
    <tbody>
      <xsl:for-each select="s:urlset/s:url">
        <tr>
          <td><a href="{s:loc}"><xsl:value-of select="s:loc"/></a></td>
          <td class="date"><xsl:value-of select="s:lastmod"/></td>
          <td class="lang">
            <xsl:for-each select="xhtml:link[@hreflang != 'x-default']">
              <a href="{@href}"><xsl:value-of select="@hreflang"/></a>
            </xsl:for-each>
          </td>
        </tr>
      </xsl:for-each>
    </tbody>
  </table>
</div>
</body>
</html>
</xsl:template>
</xsl:stylesheet>
