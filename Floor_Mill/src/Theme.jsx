import { extendTheme } from '@chakra-ui/react';

const theme = extendTheme({
  colors: {
    primary: {
      50: '#ffe8e8',
      100: '#f2b5b5',
      200: '#e78181',
      300: '#dd4e4e',
      400: '#d31b1b',
      500: '#b70202', // Main color
      600: '#8d0202',
      700: '#630101',
      800: '#3a0000',
      900: '#100000',
    },
  },
  fonts: {
    heading: `'Merriweather', serif`,
    body: `'Open Sans', sans-serif`,
  },
  components: {
    Button: {
      baseStyle: {
        borderRadius: 'full',
        fontWeight: 'bold',
      },
      sizes: {
        md: {
          px: 6,
          py: 4,
        },
      },
      variants: {
        solid: {
          bg: 'primary.500',
          color: 'white',
          _hover: {
            bg: 'primary.600',
          },
        },
      },
    },
  },
});

export default theme;
