import React, { Component } from 'react';
import { connect } from 'react-redux';
import { Routes, Route, Navigate } from 'react-router-dom';

import UserManage from '../containers/System/UserManage';
import ProductManage from '../containers/System/ProductManage';
import RegisterPackageGroupOrAcc from '../containers/System/RegisterPackageGroupOrAcc';

class System extends Component {
  render() {
    const { systemMenuPath } = this.props;
    return (
      <div className="system-container">
        <div className="system-list">
          <Routes>
            <Route path="/system/user-manage" element={<UserManage />} />
            <Route path="/system/product-manage" element={<ProductManage />} />
            <Route path="/system/register-package-group-or-account" element={<RegisterPackageGroupOrAcc />} />
            {/* fallback route */}
            <Route path="*" element={<Navigate to={systemMenuPath} replace />} />
          </Routes>
        </div>
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    systemMenuPath: state.app.systemMenuPath,
  };
};

export default connect(mapStateToProps)(System);
