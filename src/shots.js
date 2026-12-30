// Put screenshots in src/shots/<project id>/ (any file name, shown in name order)
const files=import.meta.glob('./shots/**/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}',{eager:true,query:'?url',import:'default'});
export const shotsOf=id=>Object.keys(files).filter(k=>k.includes(`/shots/${id}/`)).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true})).map(k=>files[k]);
