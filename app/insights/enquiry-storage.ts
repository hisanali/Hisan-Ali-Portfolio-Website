export const qaName = /^Website QA(?:$|\s*[-–—:])/i;
export const qaMessage = /^(Setup test for Hisan[’']s private enquiry inbox|Synthetic migration verification only|QA TEST ONLY\b)/i;

export function quoted(value: string) {
  return '"' + value.replace(/["\\]/g, '\\$&') + '"';
}

export function visibleEnquiries() {
  // Postgres uses \y for the word boundary in the existing QA marker.
  const tests = [
    ['name', qaName.source],
    ['message', qaMessage.source.replace('\\b', '\\y')],
  ];
  const clauses = tests.map(
    ([key, pattern]) => `or(details->>${key}.is.null,details->>${key}.not.imatch.${quoted(pattern)})`,
  );
  return new URLSearchParams({ and: '(' + clauses.join(',') + ')' });
}

export async function portfolioRestResponse(resource:string,method='GET',body?:object,prefer?:string){
 const base=process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY||process.env.SUPABASE_SECRET_KEY;
 if(!base||!key)throw new Error('Enquiry storage is not configured.');
 return fetch(`${base}/rest/v1/${resource}`,{method,headers:{apikey:key,Authorization:`Bearer ${key}`,'Content-Type':'application/json',...(prefer?{Prefer:prefer}:{})},body:body?JSON.stringify(body):undefined,cache:'no-store',signal:AbortSignal.timeout(10000)});
}
export function enquiryResponse(path:string,method='GET',body?:object,prefer?:string){
 return portfolioRestResponse('portfolio_enquiries'+path,method,body,prefer);
}
