"use client";

import React, { useState, useEffect } from 'react'
import Image from 'next/image';
import useTranslation from "@/hooks/useTranslation";
import { getComments } from "@/api/user/ApiService";

import educatorThumb from "../../public/educator-thumb-img.png"

interface Comment {
  _id: string;
  text: string;
  userId: {
    _id: string;
    name: string;
    image?: string;
  };
  createdAt: string;
}

interface PodcastCommentProps {
  courseDetails: any;
  podcastId?: string;
}

const PodcastComment = ({ courseDetails, podcastId }: PodcastCommentProps) => {
  const { t } = useTranslation();
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [page, setPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(true);

  const fetchComments = async (pageNum: number = 1, append: boolean = false) => {
    if (!podcastId && !courseDetails?._id) return;
    
    try {
      setLoading(true);
      const response = await getComments({
        podcastId: podcastId || courseDetails?._id,
        page: pageNum,
        limit: 10
      });
      
      const newComments = response?.data?.data?.list || response?.data?.data?.comments || response?.data?.data || [];
      
      if (append) {
        setComments(prev => [...prev, ...newComments]);
      } else {
        setComments(newComments);
      }
      
      setHasMore(newComments.length >= 10);
      setPage(pageNum);
    } catch (error) {
      console.error('Error fetching comments:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComments(1, false);
  }, [podcastId, courseDetails?._id]);

  const loadMoreComments = () => {
    if (!loading && hasMore) {
      fetchComments(page + 1, true);
    }
  };

  // Function to get first letter of name
  const getFirstLetter = (name: string) => {
    return name?.charAt(0)?.toUpperCase() || 'U';
  };

  // Function to render user avatar
  const renderUserAvatar = (user: Comment['userId']) => {
    if (user?.image) {
      return (
        <img 
          className="w-[60px] h-[60px] object-cover rounded-full" 
          src={user.image} 
          alt={user.name || 'User'} 
          width={60}
          height={60}
        />
      );
    }
    
    return (
      <div className="w-[60px] h-[60px] bg-[#0F431F] rounded-full flex items-center justify-center">
        <span className="text-white text-xl font-semibold">
          {getFirstLetter(user?.name || 'User')}
        </span>
      </div>
    );
  };

  return (
    <div>
      <h4 className="text-2xl text-[#111111] font-medium font-pepi mb-5">{t('UPDATE.PODCAST_COMMENT.COMMENTS')}</h4>
      
      {loading && comments.length === 0 ? (
        <div className="flex justify-center items-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0F431F]"></div>
        </div>
      ) : (
        <div className="flex flex-col gap-[10px]">
          {comments.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              {t('UPDATE.PODCAST_COMMENT.NO_COMMENTS')}
            </div>
          ) : (
            comments.map((comment) => (
              <div key={comment._id} className="flex border border-[#D6DCD8] p-5 rounded-[10px] gap-[12px]">
                <div>
                  {renderUserAvatar(comment.userId)}
                </div>
                <div className="flex-1">
                  <h5 className="text-[18px] text-[#0F431F] font-semibold mb-1">
                    {comment.userId?.name || 'Anonymous'}
                  </h5>
                  <p className="text-base text-[#111111] font-medium">{comment.text}</p>
                  <p className="text-sm text-gray-500 mt-2">
                    {new Date(comment.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))
          )}
          
          {hasMore && (
            <div className="flex justify-center mt-4">
              <button
                onClick={loadMoreComments}
                disabled={loading}
                className="px-6 py-2 bg-[#0F431F] text-white rounded-lg hover:bg-[#0F431F]/90 disabled:opacity-50"
              >
                {loading ? 'Loading...' : 'Load More Comments'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default PodcastComment