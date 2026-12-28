import React, { Component } from 'react';
import { Modal, Button, Form, FormControl, FormGroup, ControlLabel, Checkbox } from 'react-bootstrap';

export class AddSchedModalForm extends Component {

  constructor(props){
   super(props);

   this.handleSubmit = this.handleSubmit.bind(this);
   this.handleChange = this.handleChange.bind(this);

   this.state = {
     showSlug: "",
     startTime: "",
     endTime: "",
     dow: 1
   }

  }

  handleSubmit(e){
    this.props.onSubmit(this.state, this.props.parent);
    e.preventDefault();
    this.props.onClose();
    this.clearInputs();
  }

  handleChange(e) {
    this.setState({ [e.target.id] : e.target.value});
  }

  validate(){
    const slugLength = this.state.showSlug.length;
    const startLength = this.state.startTime.length;
    const endLength = this.state.endTime.length;
    const dow = this.state.dow;
    if (slugLength >= 1) return 'success';
    else if (slugLength < 1) return 'warning';
    return null;
  }

  clearInputs(){
    this.setState({ 
     showSlug: "",
     startTime: "",
     endTime: "",
     dow: 1})
  }

  render() {

    if(!this.props.show) {
      return null;
    }

    const enableSaveButton = this.state.showSlug.length >= 1 && this.state.startTime.length >= 1 && this.state.endTime.length >= 1 && 0 < this.state.dow < 8;

    return(
      <Modal show={true} onHide={this.props.onClose} backdrop="static" >
        <Modal.Header closeButton closeLabel="Close">
          <Modal.Title>Add Schedule Slot</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form id="addSchedForm" onSubmit={this.handleSubmit}>
            <FormGroup controlId="showSlug" validationState={this.validate()}>
              <ControlLabel>Show Slug</ControlLabel>
              <FormControl type="text" value={this.state.showSlug} placeholder="Enter Show Slug" onChange={this.handleChange} />
              <FormControl.Feedback />
            </FormGroup>
            <FormGroup controlId="startTime">
              <ControlLabel>Start Time</ControlLabel>
              <FormControl type="time" value={this.state.startTime} placeholder="00:00" onChange={this.handleChange} />
            </FormGroup>
            <FormGroup controlId="endTime">
              <ControlLabel>End Time</ControlLabel>
              <FormControl type="time" value={this.state.endTime} placeholder="00:00" onChange={this.handleChange} />
            </FormGroup>
            <FormGroup controlId="dow">
              <ControlLabel>Day of Week</ControlLabel>
              <FormControl type="number" min="1" max="7" value={Number(this.state.dow)} onChange={this.handleChange} />
            </FormGroup>
          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button onClick={this.props.onClose}>Cancel</Button>
          <Button disabled={!enableSaveButton} type="submit" form="addSchedForm">Save Schedule Slot</Button>
        </Modal.Footer>
      </Modal>
    );
  }
}

export default AddSchedModalForm;
