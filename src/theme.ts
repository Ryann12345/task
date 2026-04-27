import { Theme, createTheme } from '@mui/material';

const white = '#FFFFFF';
const jiraBlue = '#0052CC';
const jiraDarkBlue = '#003A8C';
const jiraLightBlue = '#4C9AFF';
const jiraText = '#172B4D';
const jiraTextSecondary = '#42526E';
const jiraTextDisabled = '#7A869A';
const jiraBackground = '#F4F5F7';
const jiraBorder = '#EBECF0';

export const theme: Theme = createTheme({
    palette: {
        primary: {
            main: jiraBlue,
            light: jiraLightBlue,
            dark: jiraDarkBlue,
            contrastText: white,
        },
        secondary: {
            main: '#6B778C',
            light: '#97A0AF',
            dark: '#505F79',
            contrastText: white,
        },
        error: {
            light: '#FF8F73',
            main: '#DE350B',
            dark: '#BF2600',
            contrastText: white,
        },
        warning: {
            main: '#FF991F',
            dark: '#FF8B00',
            light: '#FFC480',
            contrastText: jiraText,
        },
        info: {
            light: jiraLightBlue,
            main: jiraBlue,
            dark: jiraDarkBlue,
            contrastText: white,
        },
        success: {
            main: '#00875A',
            light: '#36B37E',
            dark: '#006644',
            contrastText: white,
        },
        grey: {
            '50': '#FAFBFC',
            '100': jiraBackground,
            '200': jiraBorder,
            '300': '#DFE1E6',
            '400': jiraTextDisabled,
            '500': jiraTextSecondary,
            '600': '#5E6C84',
            '700': '#42526E',
            '800': '#253858',
            '900': jiraText,
            A100: '#d5d5d5',
            A200: '#aaaaaa',
            A400: '#303030',
            A700: '#616161',
        },
        contrastThreshold: 3,
        tonalOffset: 0.2,
        text: {
            primary: jiraText,
            secondary: jiraTextSecondary,
            disabled: jiraTextDisabled,
        },
        divider: jiraBorder,
        background: {
            paper: white,
            default: jiraBackground,
        },
        action: {
            active: jiraTextSecondary,
            hover: 'rgba(9, 30, 66, 0.06)',
            hoverOpacity: 0.06,
            selected: 'rgba(9, 30, 66, 0.08)',
            disabled: 'rgba(9, 30, 66, 0.25)',
            disabledBackground: 'rgba(9, 30, 66, 0.04)',
        },
    },
    typography: {
        fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        h1: {
            fontSize: '2.125rem',
            fontWeight: 600,
            lineHeight: 1.2,
            color: jiraText,
        },
        h2: {
            fontSize: '1.5rem',
            fontWeight: 600,
            lineHeight: 1.2,
            color: jiraText,
        },
        h3: {
            fontSize: '1.25rem',
            fontWeight: 600,
            lineHeight: 1.2,
            color: jiraText,
        },
        h4: {
            fontSize: '1.125rem',
            fontWeight: 600,
            lineHeight: 1.2,
            color: jiraText,
        },
        h5: {
            fontSize: '1rem',
            fontWeight: 600,
            lineHeight: 1.2,
            color: jiraText,
        },
        h6: {
            fontSize: '0.875rem',
            fontWeight: 600,
            lineHeight: 1.2,
            color: jiraText,
        },
        body1: {
            fontSize: '0.875rem',
            fontWeight: 400,
            lineHeight: 1.4285714285714286,
            color: jiraText,
        },
        body2: {
            fontSize: '0.75rem',
            fontWeight: 400,
            lineHeight: 1.3333333333333333,
            color: jiraTextSecondary,
        },
        subtitle1: {
            fontSize: '0.875rem',
            fontWeight: 500,
            lineHeight: 1.5714285714285714,
            color: jiraTextSecondary,
        },
        subtitle2: {
            fontSize: '0.75rem',
            fontWeight: 500,
            lineHeight: 1.3333333333333333,
            color: jiraTextDisabled,
        },
    },
    shape: {
        borderRadius: 3,
    },
    shadows: [
        'none',
        'rgba(9, 30, 66, 0.07) 0px 1px 1px, rgba(9, 30, 66, 0.05) 0px 0px 1px',
        'rgba(9, 30, 66, 0.1) 0px 1px 1px, rgba(9, 30, 66, 0.08) 0px 0px 1px',
        'rgba(9, 30, 66, 0.13) 0px 2px 2px, rgba(9, 30, 66, 0.1) 0px 0px 1px',
        'rgba(9, 30, 66, 0.15) 0px 3px 3px, rgba(9, 30, 66, 0.13) 0px 0px 1px',
        'rgba(9, 30, 66, 0.18) 0px 4px 5px, rgba(9, 30, 66, 0.15) 0px 0px 1px',
        'rgba(9, 30, 66, 0.2) 0px 5px 7px, rgba(9, 30, 66, 0.18) 0px 0px 1px',
        'rgba(9, 30, 66, 0.22) 0px 6px 8px, rgba(9, 30, 66, 0.2) 0px 0px 1px',
        'rgba(9, 30, 66, 0.25) 0px 7px 10px, rgba(9, 30, 66, 0.22) 0px 0px 1px',
        'rgba(9, 30, 66, 0.27) 0px 8px 12px, rgba(9, 30, 66, 0.25) 0px 0px 1px',
        'rgba(9, 30, 66, 0.3) 0px 9px 14px, rgba(9, 30, 66, 0.27) 0px 0px 1px',
        'rgba(9, 30, 66, 0.32) 0px 10px 16px, rgba(9, 30, 66, 0.3) 0px 0px 1px',
        'rgba(9, 30, 66, 0.35) 0px 11px 18px, rgba(9, 30, 66, 0.32) 0px 0px 1px',
        'rgba(9, 30, 66, 0.37) 0px 12px 20px, rgba(9, 30, 66, 0.35) 0px 0px 1px',
        'rgba(9, 30, 66, 0.4) 0px 13px 22px, rgba(9, 30, 66, 0.37) 0px 0px 1px',
        'rgba(9, 30, 66, 0.42) 0px 14px 24px, rgba(9, 30, 66, 0.4) 0px 0px 1px',
        'rgba(9, 30, 66, 0.45) 0px 15px 26px, rgba(9, 30, 66, 0.42) 0px 0px 1px',
        'rgba(9, 30, 66, 0.47) 0px 16px 28px, rgba(9, 30, 66, 0.45) 0px 0px 1px',
        'rgba(9, 30, 66, 0.5) 0px 17px 30px, rgba(9, 30, 66, 0.47) 0px 0px 1px',
        'rgba(9, 30, 66, 0.52) 0px 18px 32px, rgba(9, 30, 66, 0.5) 0px 0px 1px',
        'rgba(9, 30, 66, 0.55) 0px 19px 34px, rgba(9, 30, 66, 0.52) 0px 0px 1px',
        'rgba(9, 30, 66, 0.57) 0px 20px 36px, rgba(9, 30, 66, 0.55) 0px 0px 1px',
        'rgba(9, 30, 66, 0.6) 0px 21px 38px, rgba(9, 30, 66, 0.57) 0px 0px 1px',
        'rgba(9, 30, 66, 0.62) 0px 22px 40px, rgba(9, 30, 66, 0.6) 0px 0px 1px',
        'rgba(9, 30, 66, 0.65) 0px 23px 42px, rgba(9, 30, 66, 0.62) 0px 0px 1px',
    ],
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: 'none',
                    fontWeight: 500,
                    fontSize: '0.875rem',
                    borderRadius: '3px',
                    padding: '6px 16px',
                },
                contained: {
                    boxShadow: 'none',
                    '&:hover': {
                        boxShadow: 'none',
                    },
                },
                outlined: {
                    borderColor: '#DFE1E6',
                },
            },
        },
        MuiInputBase: {
            styleOverrides: {
                root: {
                    fontSize: '0.875rem',
                },
            },
        },
        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    borderRadius: '3px',
                    fontSize: '0.875rem',
                    '& fieldset': {
                        borderColor: '#DFE1E6',
                    },
                    '&:hover:not(.Mui-focused) fieldset': {
                        borderColor: '#C1C7D0',
                    },
                    '&.Mui-focused fieldset': {
                        borderColor: jiraBlue,
                        borderWidth: '2px',
                    },
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: '3px',
                    boxShadow: 'rgba(9, 30, 66, 0.13) 0px 1px 1px, rgba(9, 30, 66, 0.1) 0px 0px 1px',
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                elevation1: {
                    boxShadow: 'rgba(9, 30, 66, 0.13) 0px 1px 1px, rgba(9, 30, 66, 0.1) 0px 0px 1px',
                },
                elevation2: {
                    boxShadow: 'rgba(9, 30, 66, 0.15) 0px 2px 2px, rgba(9, 30, 66, 0.13) 0px 0px 1px',
                },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: {
                    borderRadius: '3px',
                    height: '24px',
                    fontSize: '0.75rem',
                },
                label: {
                    paddingLeft: '8px',
                    paddingRight: '8px',
                },
            },
        },
        MuiDivider: {
            styleOverrides: {
                root: {
                    borderColor: jiraBorder,
                },
            },
        },
        MuiTooltip: {
            styleOverrides: {
                tooltip: {
                    backgroundColor: jiraText,
                    fontSize: '0.75rem',
                    padding: '6px 12px',
                    borderRadius: '3px',
                },
                arrow: {
                    color: jiraText,
                },
            },
        },
    },
});
