/** @format */

$(function () {
	$("#nav-div").html(
		`<nav
				class="navbar navbar-header guppy-navbar navbar-dark navbar-expand-lg fixed-top"
			>
				<button
					class="navbar-toggler"
					type="button"
					data-toggle="collapse"
					data-target="#navbar-links"
				>
					<span class="navbar-toggler-icon"></span>
				</button>
        
				<div
					class="collapse navbar-collapse nav-fill nova-oval-nav"
					id="navbar-links"
				>
          <div class="guppy-home-icon">
            <a 
              class="guppy-nav-social-icon"
              href="../home/index.html"
              target="_self"
              title="Home Page"
              id="guppy-logo-link"
            >
              <img
                src="../../assets/images/icons-logos/6tg.png"
                alt="6 Ton Guppy logo"
                id="guppy-logo-icon"
              />
            </a>
          </div>
					<a
						class="nav-item nav-link guppy-nav-link"
						href="../blog/index.html"
						target="_self"
						title="Blog Posts"
						>blog</a
					>
          <a
            class="nav-item nav-link guppy-nav-link"
            href="../books/index.html"
            target="_self"
            title="Book Reviews"
            >books</a
          >
					<a
						class="nav-item nav-link guppy-nav-link"
						href="../food/index.html"
						target="_self"
						title="Food Reviews and Recipes"
						>food</a
					>
          <a class="nav-item nav-link guppy-nav-link"
            href="../games/index.html"
            target="_self"
            title="Video Game and Board Game Reviews"
            >games</a
          >
          <a
            class="nav-item nav-link guppy-nav-link"
            href="../movies/index.html"
            target="_self"
            title="Movie Reviews"
            >movies</a
          >
					<a
						class="nav-item nav-link guppy-nav-link"
						href="../music/index.html"
						target="_self"
						title="Music Reviews"
						>music</a
					>
					<a
						class="nav-item nav-link guppy-nav-link"
						href="../travel/index.html"
						target="_self"
						title="Travel Blogs"
						>travel</a
					>
					<div class="guppy-nav-social-icon-wrapper">
						<a
							class="guppy-nav-social-icon"
							href="https://www.instagram.com/6tonguppy"
							title="@6tonguppy on Instagram"
							target="_blank"
							id="guppy-ig-link"
						>
							<img
								src="../../assets/images/icons-logos/instagram.png"
								alt="Instagram Logo"
								id="guppy-ig-icon"
							/>
						</a>
						<span class="guppy-nav-social-icon-spacer"></span>
						<a
							class="guppy-nav-social-icon"
							href="https://www.youtube.com/@6TonGuppy"
							title="6 Ton Guppy on YouTube"
							target="_blank"
							id="guppy-yt-link"
						>
							<img
								src="../../assets/images/icons-logos/youtube.png"
								alt="YouTube Logo"
								id="guppy-yt-icon"
							/>
						</a>
						<span class="guppy-nav-social-icon-spacer"></span>
						<a
							class="guppy-nav-social-icon"
							href="https://discord.com/invite/mfKGjng4WG"
							title="6 Ton Guppy Discord Server"
							target="_blank"
							id="guppy-dc-link"
						>
							<img
								src="../../assets/images/icons-logos/discord.png"
								alt="Discord Logo"
								id="guppy-dc-icon"
							/>
						</a>
					</div>
				</div>
			</nav>`
	);

	$("#guppy-logo-link").hover(
		function () {
			$("#guppy-logo-icon").attr(
				"src",
				"../../assets/images/icons-logos/6tg-hover.png"
			);
		},
		function () {
			$("#guppy-logo-icon").attr(
				"src",
				"../../assets/images/icons-logos/6tg.png"
			);
		}
	);

	$("#guppy-ig-link").hover(
		function () {
			$("#guppy-ig-icon").attr(
				"src",
				"../../assets/images/icons-logos/instagram-hover.png"
			);
		},
		function () {
			$("#guppy-ig-icon").attr(
				"src",
				"../../assets/images/icons-logos/instagram.png"
			);
		}
	);

	$("#guppy-yt-link").hover(
		function () {
			$("#guppy-yt-icon").attr(
				"src",
				"../../assets/images/icons-logos/youtube-hover.png"
			);
		},
		function () {
			$("#guppy-yt-icon").attr(
				"src",
				"../../assets/images/icons-logos/youtube.png"
			);
		}
	);

	$("#guppy-dc-link").hover(
		function () {
			$("#guppy-dc-icon").attr(
				"src",
				"../../assets/images/icons-logos/discord-hover.png"
			);
		},
		function () {
			$("#guppy-dc-icon").attr(
				"src",
				"../../assets/images/icons-logos/discord.png"
			);
		}
	);

	$("#footer-div").html(
		`<footer class="footer fixed-bottom">
			<div class="row">
				<div class="col-md-5 guppy-footer-text">
					&copy; <span id="copyright-date"></span> 6 Ton Guppy
				</div>
				<div class="col-md-5 guppy-footer-links">
					<a
						class="guppy-footer-link"
						href="../home/request.html"
						title="Submit a form to request media for me to review"
						target="_self"
						>request a review</a
					>
					<a
						class="guppy-footer-link"
						href="../home/floor-19.html"
						title="Floor 19 Records"
						target="_self"
						>floor 19 records</a
					>
					<a
						class="guppy-footer-link"
						href="../home/red-depth.html"
						title="Red Depth Records"
						target="_self"
						>red depth records</a
					>
					<a
						class="guppy-footer-link"
						href="../home/donate.html"
						title="Make a donation"
						target="_self"
						>donate</a
					>
				</div>
			</div>
		</footer>`
	);

	$("#copyright-date").text(new Date().getFullYear());
});
