/** @format */

$(function () {
	$("#default").attr("selected", true);
	hideMediaInfoGroup();

	$("#media-type-menu").on("change", function () {
		const mediaType = $("#media-type-menu option:selected").val();
		populateMediaInfoGroups(mediaType);
	});
});

function populateMediaInfoGroups(mediaType) {
	if (mediaType != null && mediaType != "") {
		showMediaInfoGroup(true);
		const mediaTypeText = mediaType.replace("-", " ");
		const placeholderText = "Name of the " + mediaTypeText;
		$("#media-type-insert").text(mediaTypeText);
		$("#media-name-field").attr("placeholder", placeholderText);

		if (mediaType == "book") {
			$("#media-author-label").text("Who is the author?");
			$("#media-author-field").attr("placeholder", "Author's name");
		} else if (mediaType == "board-game") {
			$("#media-author-label").text("Who is the publisher?");
			$("#media-author-field").attr("placeholder", "Publisher's name");
		} else if (mediaType == "video-game") {
			$("#media-author-label").text("Who is the developer?");
			$("#media-author-field").attr("placeholder", "Developer's name");
		} else if (mediaType == "movie") {
			$("#media-author-label").text("Who is the director?");
			$("#media-author-field").attr("placeholder", "Director's name");
		} else if (mediaType == "album") {
			$("#media-author-label").text("Who is the artist?");
			$("#media-author-field").attr("placeholder", "Artist's name");
		} else if (mediaType == "place") {
			$("#media-author-label").text("Where is it?");
			$("#media-author-field").attr(
				"placeholder",
				"Address, City, State, ZIP Code"
			);
		}
	} else {
		hideMediaInfoGroup();
	}
}

function hideMediaInfoGroup() {
	$("#media-info-group").attr("hidden", true);
}

function showMediaInfoGroup() {
	$("#media-info-group").attr("hidden", false);
}
