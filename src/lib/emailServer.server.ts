import { SMTP_USERNAME, SMTP_PASS } from '$env/static/private';

import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
		host: 'smtp-relay.brevo.com',
		port: 587,
		secure: false,
		auth: {
			user: SMTP_USERNAME,
			pass: SMTP_PASS,
	},
});

transporter.verify(function (error) {
	if (error) {
		console.error(error);
	} else {
		console.log('Server is ready to take our messages');
	}
});

export default transporter;
