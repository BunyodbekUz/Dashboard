import styled from "styled-components";

const HomeWrapper = styled.section`
  display: flex;
  height: 100vh;

  aside {
    width: 350px;
    height: 100%;
    background: #f8f9fa;
    border-right: 1px solid #dee2e6;

    nav {
      display: flex;
      flex-direction: column;
      width: 100%;
      padding: 20px;
      gap: 10px;

      .button {
        display: flex;
        align-items: center;
        gap: 15px;
        width: 100%;
        padding: 12px 16px;
        border-radius: 8px;
        text-decoration: none;
        font-size: 16px;
        font-weight: 500;
        transition: 0.3s ease;
        color: #212529;
        background: transparent;

        h5 {
          font-size: 18px;
          margin: 0;
        }

        p {
          margin: 0;
          font-size: 12px;
          color: #6c757d;
        }

        div {
          display: flex;
          flex-direction: column;
          align-items: start;
        }

        span {
          font-size: 22px; /* Icon kattaligi */
        }

        &:hover {
          background: #e9ecef;
        }

        &.active {
          background: #212529;
          color: #fff;

          p {
            color: #e9ecef;
          }
        }
      }
    }
  }

  main {
    display: flex;
    flex-direction: column;
    height: 100%;
    width: calc(100% - 350px);
    overflow-y: scroll;

    header {
      width: 100%;
      height: 70px;
      display: flex;
      align-items: center;
      padding: 0 20px;
      background: #fff;
      border-bottom: 1px solid #dee2e6;
      position: sticky;
      top: 0;
      justify-content: space-between;
    }

    section {
      width: 100%;
      height: calc(100% - 70px);
      background: #f1f3f5;
      padding: 20px;
    }
  }
`;

export default HomeWrapper;
