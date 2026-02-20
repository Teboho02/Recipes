import { createStyles, css } from "antd-style";

export const useStyles = createStyles(({ token }) => ({
  pageWrapper: css`
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
  `,

  card: css`
    width: 420px;
    border-radius: 16px;
    box-shadow: 0 8px 40px rgba(0, 0, 0, 0.1);
    padding: 12px 8px;
  `,

  header: css`
    text-align: center;
    margin-bottom: 32px;
  `,


  title: css`
    margin: 0 !important;
    color: #141414;
  `,

  input: css`
    border-radius: 8px;
  `,

  rememberRow: css`
    display: flex;
    justify-content: space-between;
    align-items: center;
  `,



  submitButton: css`
    border-radius: 8px;
    height: 44px;
    font-weight: 600;
    font-size: 15px;
    background: linear-gradient(90deg, ${token.colorPrimary}, #4096ff) !important;
    border: none !important;
  `,

  signupText: css`
    text-align: center;
  `,

  signupLink: css`
    color: ${token.colorPrimary};
    font-weight: 500;
  `,
}));