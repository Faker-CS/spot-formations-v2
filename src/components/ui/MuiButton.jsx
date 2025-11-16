import { Button } from '@mui/material';
import { styled } from '@mui/material/styles';

// Custom styled button for small size to override padding
const SmallButton = styled(Button)(({ theme }) => ({
  padding: '9px 40px',
  height: '36px',
  '& .MuiButton-label': {
    width: '162px',
    height: '18px',
  },
}));

function MuiButton({ size = 'normal', children, ...props }) {
  const isSmall = size === 'small';

  const buttonStyles = {
    // Default State
    background: isSmall
      ? 'linear-gradient(180deg, #FFBC41 26%, #FF5758 100%)'
      : 'linear-gradient(180deg, #FFBC41 26%, #FF5758 100%)',
    color: 'white',
    width: isSmall ? '242px' : '252px',
    height: isSmall ? '36px' : '58px',
    // typography: isSmall ? 'buttonSmall' : 'button',
    // Hover State (Over)
    '&:hover': {
      background: '#FC7F16', // Solid orange
      color: 'white',
    },
    // Active State (On Click)
    '&:active': {
      background: '#FC7F16', // Solid orange
      color: '#FFE4B4', // Light yellow text
    },
    // Disabled State (Inactif)
    '&.Mui-disabled': {
      background: '#D9D9D9', // Light gray
      border: '1px solid #ABABAB',
      color: '#ABABAB',
    },
  };

  return isSmall ? (
    <SmallButton sx={buttonStyles} {...props}>
      {children}
    </SmallButton>
  ) : (
    <Button sx={buttonStyles} {...props}>
      {children}
    </Button>
  );
}

export default MuiButton;