let brevoAPI = import.meta.env.VITE_BREVO_API;

import nodemailer from 'nodemailer';
import brevoTransport from 'nodemailer-brevo-transport';

const transporter = nodemailer.createTransport(
	new brevoTransport({
		apiKey: brevoAPI
	})
);

transporter.verify(function (error, success) {
	if (error) {
		console.error(error);
	} else {
		console.log('Server is ready to take our messages');
	}
});

export default transporter;
