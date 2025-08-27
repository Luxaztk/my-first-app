import React, { Component } from 'react';
import { Scrollbar } from 'react-scrollbars-custom';
import './CustomScrollbars.scss';

class CustomScrollbars extends Component {
  ref = React.createRef();

  getScrollLeft = () => {
    return this.ref.current ? this.ref.current.scrollLeft : 0;
  };

  getScrollTop = () => {
    return this.ref.current ? this.ref.current.scrollTop : 0;
  };

  scrollToBottom = () => {
    if (!this.ref.current) return;
    const targetScrollTop = this.ref.current.scrollHeight;
    this.scrollTo(targetScrollTop);
  };

  scrollTo = (targetTop) => {
    const { quickScroll } = this.props;
    if (!this.ref.current) return;

    const scrollElem = this.ref.current;
    const originalTop = scrollElem.scrollTop;
    let iteration = 0;

    const scroll = () => {
      iteration++;
      if (iteration > 30) return;

      scrollElem.scrollTop = originalTop + ((targetTop - originalTop) / 30) * iteration;

      if (quickScroll) {
        scroll();
      } else {
        setTimeout(scroll, 20);
      }
    };

    scroll();
  };

  render() {
    const { className, disableVerticalScroll, disableHorizontalScroll, children, ...otherProps } = this.props;

    return (
      <Scrollbar
        ref={this.ref}
        style={{ width: '100%', height: '100%' }}
        className={className ? className + ' custom-scrollbar' : 'custom-scrollbar'}
        noScrollX={disableHorizontalScroll}
        noScrollY={disableVerticalScroll}
        {...otherProps}
      >
        {children}
      </Scrollbar>
    );
  }
}

export default CustomScrollbars;
