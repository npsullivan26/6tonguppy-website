/** @format */

const $ = require("jquery")(window);
const { createTransport } = require("nodemailer");
const { MailtrapTransport } = require("mailtrap");

const requestForm = $("#request-form");

requestForm.addEventListener("submit", sendMail());

function sendMail() {
	const TOKEN = process.env.MAILTRAP_PASS;

	const transport = createTransport(
		MailtrapTransport({
			token: TOKEN
		})
	);

	const mediaType = $("#media-type-menu").val();
	const mediaName = $("#media-name-field").val();
	const mediaAuthor = $("#media-author-field").val();
	const messageBody = $("#message-body").val();

	const sender = {
		address: $("#email-field").val(),
		name: $("#name-field").val()
	};

	if (sender.address == null || sender.address == "")
		sender.address = "6tonguppy@gmail.com";

	const recipients = ["6tonguppy@gmail.com"];

	transport
		.sendMail({
			from: sender,
			to: recipients,
			subject: `New ${mediaType} request from ${sender.name}: ${mediaName} | ${mediaAuthor}`,
			text: messageBody,
			category: "Review Request"
		})
		.then(
			console.log("Successfully sent request"),
			console.error("Failed to send request")
		);
}
