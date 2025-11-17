// import React from 'react'
// import ChatbotView from '../../views/Chatbotview.jsx';
// import UseChatbotViewModel from '../../viewmodels/UseChatbotViewModel.jsx';

// function ChatBot() {
//     const {states, functions} = UseChatbotViewModel()
//     const {responseContent, query, searchInput , showResponse  } = states;
//     const { handleSearch, setQuery, setSearchInput, setResponseContent , onSearch, setShowResponse, loadQueryFromURL, fetchStreamingResponse } = functions;

//   return (
//     <ChatbotView
//       responseContent={responseContent}
//       query={query}
//       searchInput={searchInput}
//       handleSearch={handleSearch}
//       setQuery={setQuery}
//       setSearchInput={setSearchInput}
//       setResponseContent={setResponseContent}
//       showResponse={showResponse}
//       onSearch={onSearch}
//       setShowResponse={setShowResponse}
//       loadQueryFromURL={loadQueryFromURL}
//       fetchStreamingResponse={fetchStreamingResponse}
//     />
//   )
// }

// export default ChatBot;

import React from "react";
import ChatbotView from "../../views/ChatBotView";
import UseChatbotViewModel from "../../viewmodels/UseChatViewModel";



function ChatBot() {
  const { states, functions } = UseChatbotViewModel();

  const {
    responseContent,
    query,
    searchInput,
    showResponse,
    chatHistory,
  } = states;

  const {
    handleSearch,
    fetchStreamingResponse,
    setSearchInput,
  } = functions;

  return (
    <ChatbotView
      responseContent={responseContent}
      query={query}
      searchInput={searchInput}
      chatHistory={chatHistory}
      showResponse={showResponse}
      onSearch={handleSearch}
      setSearchInput={setSearchInput}
      fetchStreamingResponse={fetchStreamingResponse}
    />
  );
}

export default ChatBot;
