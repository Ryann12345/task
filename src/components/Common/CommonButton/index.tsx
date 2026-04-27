import {Button, styled} from "@mui/material";
import {FC, ReactElement} from "react";

type Props = {
    label: string,
    color?: "primary" | "secondary" | "error" | "inherit" | "success" | "info" | "warning",
    disabled?: boolean,
    variant?: "text" | "outlined" | "contained",
    size?: "small" | "medium" | "large",
    sx?: object,
    startIcon?: ReactElement,
    onClick: () => void,
    bgColor?: string,
    textColor?: string,
}

const StyledButton = styled(Button, {
    shouldForwardProp: (prop) => prop !== 'bgColor' && prop !== 'textColor',
})<{ bgColor?: string; textColor?: string }>(({ theme, bgColor, textColor }) => ({
    backgroundColor: !bgColor ? theme.palette.primary.dark : theme.palette[bgColor as keyof typeof theme.palette] as string,
    color: !textColor ? theme.palette.primary.contrastText : theme.palette[textColor as keyof typeof theme.palette] as string,
    borderRadius: '32px',
    textTransform: 'capitalize',
    '&:hover': {
        backgroundColor: !bgColor ? theme.palette.primary.dark : theme.palette[bgColor as keyof typeof theme.palette] as string,
        color: !textColor ? theme.palette.primary.contrastText : theme.palette[textColor as keyof typeof theme.palette] as string,
    }
}));

export const CommonButton: FC<Props> = ({label, color, disabled, variant, size, sx, startIcon, onClick, bgColor, textColor}: Props) => {
    return <StyledButton
        color={color}
        variant={variant}
        disabled={disabled}
        size={size}
        sx={sx}
        startIcon={startIcon}
        onClick={onClick}
        bgColor={bgColor}
        textColor={textColor}
    >
        {label}
    </StyledButton>
}
