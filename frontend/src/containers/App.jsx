import React, { Component, Fragment } from 'react';
import { connect } from 'react-redux';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ReduxRouter } from '@lagunovsky/redux-react-router';
import { history } from '../redux';
import { ToastContainer } from 'react-toastify';

import { UserIsAuthenticated, UserIsNotAuthenticated } from '../hoc/authentication';
import { path } from '../utils';

import Home from '../routes/Home.jsx';
import Login from './Auth/Login.jsx';
import Header from './Header/Header.jsx';
import System from '../routes/System.jsx';

import { CustomToastCloseButton } from '../components/CustomToast';
import ConfirmModal from '../components/ConfirmModal.jsx';

import '@fortawesome/fontawesome-free/css/all.min.css';
import '@fortawesome/fontawesome-free-webfonts/css/fontawesome.css';
import '@fortawesome/fontawesome-free-webfonts/css/fa-solid.css';
import '@fortawesome/fontawesome-free-webfonts/css/fa-regular.css';
import '@fortawesome/fontawesome-free-webfonts/css/fa-brands.css';

class App extends Component {
  render() {
    return (
      <Fragment>
        <ReduxRouter history={history}>
          <div className="main-container">
            <ConfirmModal />
            {this.props.isLoggedIn && <Header />}

            <span className="content-container">
              <Routes>
                <Route path={path.HOME} element={<Home />} />
                <Route
                  path={path.LOGIN}
                  element={
                    <UserIsNotAuthenticated>
                      <Login />
                    </UserIsNotAuthenticated>
                  }
                />
                <Route
                  path={path.SYSTEM}
                  element={
                    <UserIsAuthenticated>
                      <System />
                    </UserIsAuthenticated>
                  }
                />
                <Route path="*" element={<Navigate to={path.HOME} replace />} />
              </Routes>
            </span>

            <ToastContainer
              className="toast-container"
              toastClassName="toast-item"
              bodyClassName="toast-item-body"
              autoClose={false}
              hideProgressBar={true}
              pauseOnHover={false}
              pauseOnFocusLoss={true}
              closeOnClick={false}
              draggable={false}
              closeButton={<CustomToastCloseButton />}
            />
          </div>
        </ReduxRouter>
      </Fragment>
    );
  }
}

const mapStateToProps = (state) => ({
  started: state.app.started,
  isLoggedIn: state.admin.isLoggedIn,
});

export default connect(mapStateToProps)(App);
