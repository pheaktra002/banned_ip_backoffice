export function transferArrayToString(arr: string[], signsToShow:string): string {
  return arr.filter((item) => item != null && item !== undefined && item !== '').join(`${signsToShow}`) || '';
}
