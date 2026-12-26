enum RNA {
  G = 'C',
  C = 'G',
  T = 'A',
  A = 'U',
}

// const isRNA = Object.keys(RNA).filter(key => isNaN(Number(key)));

export function toRna(DNA: string): string {
  let RNAString = '';
  for (let nucleotide of DNA) {
    switch (nucleotide) {
      case 'G':
        RNAString += RNA.G;
        break;
      case 'C':
        RNAString += RNA.C;
        break;
      case 'T':
        RNAString += RNA.T;
        break;
      case 'A':
        RNAString += RNA.A;
        break;
      default:
        throw new Error("Invalid input DNA.");
    }
  }
  return RNAString;
}

