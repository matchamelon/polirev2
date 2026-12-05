import pymupdf,re,json
pdf=pymupdf.open('source.pdf')
out=[];seen=set();
def topic(page):
 if page<=4:return 'State immunity'
 if page<=11:return 'Separation of powers'
 if page<=17:return 'Legislative inquiries'
 if page<=22:return 'Judiciary'
 if page<=29:return 'Appropriations'
 if page<=34:return 'Delegation'
 if page<=36:return 'Public officers'
 if page<=42:return 'Local government'
 if page<=49:return 'Administrative law'
 if page<=57:return 'National economy'
 if page<=63:return 'Inherent powers'
 if page<=71:return 'Elections'
 if page<=75:return 'Public officers'
 if page<=77:return 'Judiciary'
 return 'Constitutional commissions'
exclude=re.compile(r'\b(CASE|ILLUSTRATION|SUABILITY|LIABILITY|TERM|TENURE|PLAINTIFF|\?\?\?)\b',re.I)
for n,page in enumerate(pdf,1):
 lines=page.get_text().replace('\u200b','').splitlines()
 for i,line in enumerate(lines):
  text=line.strip();t=re.sub(r'^[^A-Za-z0-9]+','',text).strip()
  if not re.search(r'\bV(?:S)?\.\s',t,re.I):continue
  if '?' in t: continue
  if not(8<len(t)<105 and re.sub(r'\bv(?:s)?\.', 'V.', t, flags=re.I).upper()==re.sub(r'\bv(?:s)?\.', 'V.', t, flags=re.I) and len(re.findall('[A-Z]',t))>6): continue
  for name in re.split(r'\s*;\s*|\s+/\s+',t):
   name=re.sub(r'\s*(?:\(|\[|→|–|:).*','',name).strip().rstrip('. )')
   name=re.sub(r'^(IMPT\]|CORRECTION ON|SEE|JUDGE)\s+','',name)
   if '?' in name or not re.search(r'\bV(?:S)?\.\s',name,re.I) or exclude.search(name) or re.search(r'\bV(?:S)?\.\s*$',name):continue
   key=re.sub(r'[^A-Z0-9]','',name.upper());key=key.replace('VERSUS','V').replace('VS','V')
   if key in seen:continue
   seen.add(key)
   chunk=[]
   for raw in lines[i+1:i+40]:
    v=raw.strip()
    if not v: continue
    if re.search(r'\bV(?:S)?\.\s',v,re.I) and re.sub(r'\bv(?:s)?\.', 'V.', v, flags=re.I).upper()==re.sub(r'\bv(?:s)?\.', 'V.', v, flags=re.I) and len(v)<105:break
    if re.match(r'^--- PAGE|^⋆|^S\.Y\.|^MTA x',v):continue
    chunk.append(v)
    if len(' '.join(chunk))>1150:break
   passage=' '.join(chunk).strip()[:1400]
   if not passage:passage='No explanatory passage was extracted on this page. Open the source and search for the case.'
   m=re.search(r'(?:Background|Facts)\s*:\s*(.*?)(?=(?:SC\s*:|ISSUE\s*:|HELD\s*:|➔\s*SC|◆\s*SC|$))',passage,re.I)
   facts=m.group(1).strip(' ○◆➔★● ')[:650] if m else ''
   if len(facts)<35:facts='The source mentions this case, but its facts are not clearly identified in the extracted passage. Try to recall the case, then open the cited page.'
   out.append({'title':name,'topic':topic(n),'page':n,'facts':facts,'passage':passage})
open('case-extracts.js','w').write('const EXTRACT_CASES = '+json.dumps(out,ensure_ascii=False)+';\n')
print('extracted',len(out),'with clearly marked facts',sum(not x['facts'].startswith('The source mentions') for x in out))
for c in out:print(c['page'],c['title'])
