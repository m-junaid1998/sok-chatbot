// import React, { useEffect } from "react";

// import Sidebar from "../../components/Sidebar";

// import SokChatLogo from "../../assets/icons/sok-chatlogo.svg";

// import Edit from "../../assets/icons/edit.svg";

// import InputField from "../../components/InputField";

// import ButtonCustom from "../../components/ButtonCustom";

// import { Col, Row } from "react-bootstrap";

// function ChatbotView({
//   responseContent,
//   query,
//   searchInput,
//   chatHistory,
//   showResponse,
//   onSearch,
//   setSearchInput,
//   fetchStreamingResponse,
// }) {
//   useEffect(() => {
//     if (query) fetchStreamingResponse();
//   }, [query]);

//   return (
//     <div className="container-fluid noPadding">
//       <div className="bodyContainer">
//         <div className="row body-row">
//           <div className="col-md-3">
//             <Sidebar />
//           </div>
//           <div className="col-md-9 body-right-col">
//             {!showResponse ? (
//               <div className="sok-chatlogo mb-3">
//                 <img src={SokChatLogo} alt="sok-chatlogo" />
//               </div>
//             ) : (
//               <div className="chat-response-body">
//                 {chatHistory.map((item, index) => (
//                   <Row
//                     key={index}
//                     className={
//                       item.sender === "user" ? "user-response" : "bot-response"
//                     }
//                   >
//                     <Col
//                       xs={10}
//                       className={
//                         item.sender === "user" ? "user-search" : "bot-search"
//                       }
//                     >
//                       {item.sender === "user" && (
//                         <img src={Edit} alt="Edit Icon" />
//                       )}
//                       <h6>{item.message}</h6>
//                     </Col>
//                   </Row>
//                 ))}
//                 {responseContent && (
//                   <Row className="bot-response">
//                     <Col xs={10} className="bot-search">
//                       <h6>{responseContent}</h6>
//                     </Col>
//                   </Row>
//                 )}
//                 {!responseContent && query && null}
//               </div>
//             )}

//             <div className="sok-chat-container">
//               <InputField
//                 placeholder="Enter your query here..."
//                 inputContainerClass="sok-chat-input"
//                 value={searchInput}
//                 onChange={(e) => setSearchInput(e.target.value)}
//                 onKeyDown={(e) => e.key === "Enter" && onSearch(e)}
//               />
//               <ButtonCustom
//                 title="Search"
//                 className="sok-chat-btn"
//                 onClick={onSearch}
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ChatbotView;

import React, { useEffect } from "react";

import Sidebar from "../../components/Sidebar";

import SokChatLogo from "../../assets/icons/sok-chatlogo.svg";

import Edit from "../../assets/icons/edit.svg";

import InputField from "../../components/InputField";

import ButtonCustom from "../../components/ButtonCustom";

import { Col, Row } from "react-bootstrap";

function ChatbotView({
  responseContent,
  query,
  searchInput,
  chatHistory,
  showResponse,
  onSearch,
  setSearchInput,
  fetchStreamingResponse,
}) {
  useEffect(() => {
    if (query) fetchStreamingResponse();
  }, [query]);

  return (
    <div className="container-fluid noPadding">
      <div className="bodyContainer">
        <div className="row body-row">
          <div className="col-md-3">
            <Sidebar />
          </div>
          <div className="col-md-9 body-right-col">
            {!showResponse ? (
              <div className="sok-chatlogo mb-3">
                <img src={SokChatLogo} alt="sok-chatlogo" />
              </div>
            ) : (
              <div className="chat-response-body">
                {chatHistory.map((item, index) => (
                  <Row
                    key={index}
                    className={
                      item.sender === "user" ? "user-response" : "bot-response"
                    }
                  >
                    <Col
                      xs={10}
                      className={
                        item.sender === "user" ? "user-search" : "bot-search"
                      }
                    >
                      {item.sender === "user" && (
                        <img src={Edit} alt="Edit Icon" />
                      )}
                      <h6>{item.message}</h6>
                    </Col>
                  </Row>
                ))}

                {responseContent && (
                  <Row className="bot-response">
                    <Col xs={10} className="bot-search">
                      <h6>{responseContent}</h6>
                    </Col>
                  </Row>
                )}

                {!query && !responseContent && (
                  <Row className="bot-response">
                    <Col xs={10} className="bot-search">
                      <div className="loader" aria-label="Loading..."></div>
                    </Col>
                  </Row>
                )}
              </div>
            )}

            <div className="sok-chat-container">
              <InputField
                placeholder="Enter your query here...."
                inputContainerClass="sok-chat-input"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && onSearch(e)}
              />

              <ButtonCustom
                title="Search"
                className="sok-chat-btn"
                onClick={onSearch}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChatbotView;
