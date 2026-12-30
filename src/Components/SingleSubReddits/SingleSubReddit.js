import React from "react";
import "./SingleSubReddit.css";
import { useDispatch } from "react-redux";
import { fetchActiveRedditPosts, clearPosts } from "../Slices/postsSlice/postsSlice";

const FALLBACK_AVATAR =
  "https://imgs.search.brave.com/r8SaAT0A4evMc0liRJ96rFUPE24EmlAI590hcOjplDI/rs:fit:474:225:1/g:ce/aHR0cHM6Ly90c2U0/Lm1tLmJpbmcubmV0/L3RoP2lkPU9JUC5y/OTFDZFg5dnJ2cDE1/RHIxalMtOWhBSGFI/YSZwaWQ9QXBp";

export default function SingleSubReddit(props) {
  const dispatch = useDispatch();
  const isHome = props.name === "Home";
  const label = isHome ? "Home" : `r/${props.name}`;

  const loadReddit = (e) => {
    const target = e.currentTarget;
    const parent = target.parentElement;

    if (parent) {
      [...parent.children].forEach((child) => {
        child.classList.remove("active-reddit");
      });
      target.classList.add("active-reddit");
    }

    dispatch(clearPosts());
    dispatch(fetchActiveRedditPosts(isHome ? "popular" : props.name));
  };

  const avatarSrc =
    props.img && props.img.includes("http") ? props.img : FALLBACK_AVATAR;

  return (
    <section
      className={`single-subreddit ${isHome ? "active-reddit" : ""}`}
      onClick={loadReddit}
    >
      <img
        src={avatarSrc}
        alt={label}
        onError={(e) => {
          e.currentTarget.src = FALLBACK_AVATAR;
        }}
      />
      <p>{label}</p>
    </section>
  );
}