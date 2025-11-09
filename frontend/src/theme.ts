import { extendTheme, ThemeConfig } from '@chakra-ui/react'

const config: ThemeConfig = {
  initialColorMode: 'light',
  useSystemColorMode: false
}

const theme = extendTheme({
  config,
  fonts: {
    heading: 'Inter, system-ui, Avenir, Helvetica, Arial, sans-serif',
    body: 'Inter, system-ui, Avenir, Helvetica, Arial, sans-serif'
  },
  colors: {
    brand: {
      50: '#eff6ff',
      100: '#dbeafe',
      200: '#bfdbfe',
      300: '#93c5fd',
      400: '#60a5fa',
      500: '#3b82f6',
      600: '#2563eb',
      700: '#1d4ed8',
      800: '#1e40af',
      900: '#1e3a8a'
    }
  },
  styles: {
    global: (props: any) => ({
      'html, body, #root': {
        height: '100%'
      },
      // add a small, tasteful transition for color / background changes
      '*, *::before, *::after': {
        transitionProperty: 'background-color, color, border-color, box-shadow',
        transitionDuration: '200ms',
        transitionTimingFunction: 'ease'
      },
      body: {
        // background and text color should react to color mode for accurate contrast
        bg: props.colorMode === 'dark' ? 'gray.900' : 'white',
        bgGradient: props.colorMode === 'dark' ? 'linear(to-b, gray.900, gray.800)' : 'linear(to-b, white, gray.50)',
        color: props.colorMode === 'dark' ? 'gray.100' : 'gray.800',
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale'
      },
      // ensure headings and text use appropriate colors by default
      'h1,h2,h3,h4,h5,h6': {
        color: props.colorMode === 'dark' ? 'white' : 'gray.900'
      },
      'a': {
        color: props.colorMode === 'dark' ? 'brand.300' : 'brand.600'
      },
      // respect users who prefer reduced motion
      '@media (prefers-reduced-motion: reduce)': {
        '*, *::before, *::after': {
          transition: 'none !important'
        }
      }
    })
  },
  components: {
    Button: {
      baseStyle: { borderRadius: 'lg', fontWeight: '600' },
      sizes: { md: { px: 5, py: 3 } },
      defaultProps: { colorScheme: 'blue' }
    },
    Card: {
      baseStyle: (props: any) => ({
        container: {
          borderRadius: 'lg',
          shadow: 'sm',
          // set a sensible background for cards in both modes
          bg: props.colorMode === 'dark' ? 'gray.800' : 'white',
          color: props.colorMode === 'dark' ? 'gray.100' : 'gray.800',
          // smooth transitions when switching color mode
          transition: 'background-color 200ms ease, color 200ms ease, box-shadow 200ms ease'
        }
      })
    },
    Container: {
      baseStyle: (props: any) => ({
        maxW: 'container.lg',
        px: 4,
        bg: 'transparent'
      })
    },
    Input: {
      defaultProps: { focusBorderColor: 'brand.500' }
    },
    Select: {
      defaultProps: { focusBorderColor: 'brand.500' }
    }
  }
})

export default theme
