import React, { useMemo } from "react";
import { useDispatch } from "react-redux";
import { BiUpArrow, BiDownArrow } from "react-icons/bi";
import { TiMessage } from "react-icons/ti";
import { votePost } from "../Slices/postsSlice/postsSlice";
import "./SinglePost.css";

function formatTimeAgo(unixSeconds) {
  if (!unixSeconds) return "just now";
  const diffSeconds = Math.max(0, Math.floor(Date.now() / 1000) - unixSeconds);

  if (diffSeconds < 60) return "just now";
  const minutes = Math.floor(diffSeconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function getSafeImageUrl(url) {
  if (!url || typeof url !== "string") return null;
  const trimmed = url.trim();
  const isImage = /\.(jpe?g|png|gif|webp)(\?.*)?$/i.test(trimmed);
  if (!isImage) return null;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.href : null;
  } catch {
    return null;
  }
}

export default function SinglePost(props) {
  const dispatch = useDispatch();
  const userVote = props.userVote || 0;
  const imgSrc = useMemo(() => getSafeImageUrl(props.img), [props.img]);
  const timeLabel = useMemo(() => formatTimeAgo(props.timeAgo), [props.timeAgo]);

  const handleVote = (voteType) => {
    dispatch(votePost({ postTitle: props.title, voteType }));
  };

  return (
    <article className="post">
      <div className="votes" aria-label="Post voting">
        <button
          type="button"
          className={`vote-btn up ${userVote === 1 ? "active-up" : ""}`}
          onClick={() => handleVote(1)}
          aria-pressed={userVote === 1}
          aria-label="Upvote post"
        >
          <BiUpArrow />
        </button>

        <span
          className={`num-votes ${
            userVote === 1 ? "active-up" : userVote === -1 ? "active-down" : ""
          }`}
        >
          {props.upVotes}
        </span>

        <button
          type="button"
          className={`vote-btn down ${userVote === -1 ? "active-down" : ""}`}
          onClick={() => handleVote(-1)}
          aria-pressed={userVote === -1}
          aria-label="Downvote post"
        >
          <BiDownArrow />
        </button>
      </div>

      <div className="post-content">
        <header className="post-meta">
          <span className="author">u/{props.author || "unknown"}</span>
          <span className="dot">·</span>
          <time className="time-ago">{timeLabel}</time>
        </header>

        <h2 className="post-title">{props.title}</h2>

        {props.text ? <p className="post-body">{props.text}</p> : null}

        {imgSrc ? (
          <div className="post-media">
            <img src={imgSrc} alt={props.title || "Post attachment"} loading="lazy" />
          </div>
        ) : null}

        <footer className="post-footer">
          <div className="comment-icon-section">
            <TiMessage className="message-icon" aria-hidden="true" />
            <span>{props.comments ?? 0} comments</span>
          </div>
        </footer>
      </div>
    </article>
  );
}