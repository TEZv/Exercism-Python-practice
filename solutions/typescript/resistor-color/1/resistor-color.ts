enum colors {
  black,    // 0
  brown,    // 1
  red,      // 2
  orange,   // 3
  yellow,   // 4
  green,    // 5
  blue,     // 6
  violet,   // 7
  grey,     // 8
  white     // 9
}

const COLORS = Object.keys(colors).filter(key => isNaN(Number(key)));

export const colorCode = (color: string): number | undefined => {
  switch (color.toLowerCase()) {
    case 'black':
      return colors.black;
    case 'brown':
      return colors.brown;
    case 'red':
      return colors.red;
    case 'orange':
      return colors.orange;
    case 'yellow':
      return colors.yellow;
    case 'green':
      return colors.green;
    case 'blue':
      return colors.blue;
    case 'violet':
      return colors.violet;
    case 'grey':
      return colors.grey;
    case 'white':
      return colors.white;
    default:
      return undefined;
  }
}

export { COLORS };

// export const COLORS = colors;