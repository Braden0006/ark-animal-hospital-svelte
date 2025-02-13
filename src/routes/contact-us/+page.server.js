import transporter from '$lib/emailServer.server';
import { SMTP_USERNAME, EMAIL } from '$env/static/private';

export const actions = {
	default: async ({ request }) => {
		try {
			const formData = await request.formData();
			const name = formData.get('name');
			const subject = formData.get('subject');
			const email = formData.get('email');
			const body = formData.get('body');
			let html = `<h2>You have a new email from your contact form from ${name}!</h2><pre>Please reply to: ${email}</pre><pre>${body}</pre><br />`;

			const message = {
				from: SMTP_USERNAME,
				to: EMAIL,
				subject: subject,
				text: body,
				html: html
			};

			const sendEmail = async (message) => {
				await new Promise((resolve, reject) => {
					transporter.sendMail(message, (err, info) => {
						if (err) {
							console.error(err);
							reject(err);
						} else {
							resolve(info);
						}
					});
				});
			};

			await sendEmail(message);

			return {
				success: 'Email is sent'
			};
		} catch (error) {
			console.error(error);
		}
	}
};
