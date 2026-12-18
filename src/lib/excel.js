// Minimal uncompressed Office Open XML workbook for the demo roster.
export function makeExcel(rows){
 const sheet=rows.map((row,i)=>'<row r="'+(i+1)+'">'+row.map((cell,j)=>'<c r="'+String.fromCharCode(65+j)+(i+1)+'" t="inlineStr"><is><t>'+String(cell).replaceAll('&','&amp;').replaceAll('<','&lt;')+'</t></is></c>').join('')+'</row>').join('')
 const ns='http://schemas.openxmlformats.org/',rel=ns+'officeDocument/2006/relationships'
 const relationship=(type,target)=>'<Relationships xmlns="'+ns+'package/2006/relationships"><Relationship Id="rId1" Type="'+rel+'/'+type+'" Target="'+target+'"/></Relationships>'
 const files={
 '[Content_Types].xml':'<Types xmlns="'+ns+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>',
 '_rels/.rels':relationship('officeDocument','xl/workbook.xml'),
 'xl/workbook.xml':'<workbook xmlns="'+ns+'spreadsheetml/2006/main" xmlns:r="'+rel+'"><sheets><sheet name="Demo CFIT" sheetId="1" r:id="rId1"/></sheets></workbook>',
 'xl/_rels/workbook.xml.rels':relationship('worksheet','worksheets/sheet1.xml'),
 'xl/worksheets/sheet1.xml':'<worksheet xmlns="'+ns+'spreadsheetml/2006/main"><cols><col min="1" max="7" width="29" customWidth="1"/></cols><sheetData>'+sheet+'</sheetData><autoFilter ref="A1:E'+rows.length+'"/></worksheet>'}
 const u=n=>[n&255,n>>>8&255],v=n=>[...u(n),...u(n>>>16)],bytes=s=>new TextEncoder().encode(s),parts=[],dir=[]
 for(const [path,xml] of Object.entries(files)){
 const name=bytes(path),data=bytes(xml);let crc=-1
 for(const b of data){crc^=b;for(let i=0;i<8;i++)crc=crc&1?(crc>>>1)^0xedb88320:crc>>>1}
 const h=[...u(20),...u(0),...u(0),...u(0),...u(33),...v(~crc),...v(data.length),...v(data.length),...u(name.length),...u(0)]
 dir.push(...v(0x02014b50),...u(20),...h,...u(0),...u(0),...u(0),...v(0),...v(parts.length),...name)
 parts.push(...v(0x04034b50),...h,...name,...data)
 }
 const n=Object.keys(files).length
 return new Blob([new Uint8Array([...parts,...dir,...v(0x06054b50),...v(0),...u(n),...u(n),...v(dir.length),...v(parts.length),...u(0)])],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})
}
