import React from 'react'

export default function Alert(props) {
    const capitalize = (word) => word.charAt(0).toUpperCase() + word.slice(1);
return (
    <div style={{ height: '70px' }}>
      {props.alert && (
        <div className="my-alert" role="alert">
          <span>
            <b>{capitalize(props.alert.type)}</b>: {props.alert.msg}
          </span>
          <button
            type="button"
            className="my-alert-close"
            onClick={props.closeAlert}
            aria-label="Close"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}