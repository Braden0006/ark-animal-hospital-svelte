import type { RequestEvent } from '@sveltejs/kit';
import transporter from '$lib/emailServer.server';
import { fail } from '@sveltejs/kit';
import { SMTP_USERNAME, EMAIL, GOOGLE_SECRET_KEY, GOOGLE_SITE_KEY } from '$env/static/private';

export function load() {
	return {
		GOOGLE_SITE_KEY
	}
}

interface EmailMessage {
	from: string;
	to: string;
	subject: string;
	text: string;
	html: string;
}

export const actions = {
	default: async ({ request }: RequestEvent) => {
		try {
			const formData = await request.formData();
			const name = formData.get('name');
			const subject = formData.get('subject');
			const email = formData.get('email');
			const body = formData.get('body');
			const recaptchaResponse = formData.get('g-recaptcha-response');

			const html = `<h2>You have a new email from your contact form from ${name}!</h2><pre>Please reply to: ${email}</pre><pre>${body}</pre><br />`;

			if (!recaptchaResponse) {
				return fail(400, { message: 'Please complete the reCAPTCHA verification' });
			}

			const verificationURL = 'https://www.google.com/recaptcha/api/siteverify';
			const response = await fetch(verificationURL, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/x-www-form-urlencoded',
				},
				body: new URLSearchParams({
					secret: GOOGLE_SECRET_KEY,
					response: recaptchaResponse.toString()
				})
			});

			const verificationResult = await response.json();

			if (!verificationResult.success) {
				return fail(400, { message: 'reCAPTCHA verification failed' });
			}

			if (!name || !subject || !email || !body) {
				return fail(400, { message: 'All input fields have to be filled out' });
			} else if (
				typeof name != 'string' ||
				typeof email != 'string' ||
				typeof subject != 'string' ||
				typeof body != 'string'
			) {
				return fail(400, { message: 'All input fields has to be a string' });
			} else if (
				name.length > 10 ||
				subject.length > 10 ||
				email.length > 30 ||
				body.length > 250
			) {
				return fail(400, { message: 'Input fields are too long' });
			} else {
				const message = {
					from: "bradenwhitch@gmail.com",
					to: EMAIL,
					subject: subject,
					text: body,
					html: html
				};

				const sendEmail = async (message: EmailMessage) => {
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
			}

			return {
				success: 'Email sent, thank you! We will get back to you shortly!'
			};
		} catch (error) {
			console.error(error);
		}
	}
};
