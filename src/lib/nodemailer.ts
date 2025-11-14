import { env } from '@/env';
import nodemailer from 'nodemailer';

const { SMTP_HOST, SMTP_PORT, SMTP_USERNAME, SMTP_PASSWORD } = env;

const emailTransport = nodemailer.createTransport({
  host: SMTP_HOST,
  port: SMTP_PORT,
  tls: {
    rejectUnauthorized: false,
  },
  auth: {
    user: SMTP_USERNAME,
    pass: SMTP_PASSWORD,
  },
});

export default emailTransport;
