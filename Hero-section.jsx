function Herosection() {
    return (
        <div>
            <div className="main">

                <img
                    src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg"
                    alt="React Logo"
                    className="logo"
                />

                <h1>React</h1>

                <p className="para">
                    The library for web and native user interfaces
                </p>

                <div className="btn-group">
                    <button className="btn primary">Learn React</button>
                    <button className="btn outline">API Reference</button>
                </div>
            </div>


            <div className="page">

                {/* LEFT SIDE : Code Box */}
                <div className="code-box">
                    <div className="code-header">Video.js</div>

                    <pre>
                        {`function Video({ video }) {
            return (
                <div>
                <Thumbnail video={video} />
                <a href={video.url}>
                    <h3>{video.title}</h3>
                    <p>{video.description}</p>
                </a>
                <LikeButton video={video} />
                </div>
            );
            }



            function Video({ video }) {
            return (
                <div>
                <Thumbnail video={video} />
                <a href={video.url}>
                    <h3>{video.title}</h3>
                    <p>{video.description}</p>
                </a>
                <LikeButton video={video} />
                </div>
            );
            }

            `}
                    </pre>
                </div>

                {/* RIGHT SIDE : UI Card */}
                <div className="ui-area">
                    <div className="video-card">

                        <div className="thumbnail">
                            <div className="play">▶</div>
                        </div>

                        <div className="video-info">
                            <h3>My video</h3>
                            <p>Video description</p>
                        </div>

                        <div className="heart">♡</div>

                    </div>
                </div>

            </div>



        </div>
    )
}

export default Herosection;