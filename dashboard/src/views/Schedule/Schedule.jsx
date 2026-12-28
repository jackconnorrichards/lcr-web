import React, { Component } from 'react';
import {Table} from 'react-bootstrap';

import Card from '../../components/Card/Card.jsx';
import {dowDict} from '../../variables/Variables.jsx';
import {AddSchedModalForm} from '../../components/ModalForm/ModalFormSched.jsx'

const $ = window.$;

class TableList extends Component {

    state = {
        scheduleslots : [],
        isOpen : false
    };

    showtitles = {};

    updateShowsList(){
        $.get('/api/private/show').done((response) => {
            response.map((show) => {
                this.showtitles[show.slug] = show.title;
            });
            this.setState({});
        });
    }

    addScheduleSlot(data, _this){
        $.ajax({
            url : '/api/private/scheduleslot/',
            method : "post",
            data : data
        }).done((response) => {
          _this.updateScheduleSlotList()
        });
    }

    updateScheduleSlotList(){
        $.get('/api/private/scheduleslot').done((response) => {
            this.setState({scheduleslots: response});
        });
    }

    deleteScheduleSlot(id){
        $.ajax({
            url : `/api/private/scheduleslot/${id}`,
            method : "delete",
            data : {}
        }).done((response) => {
            this.updateScheduleSlotList();
        });
    }

    showHideInputForm = () => {
        this.setState(
          {
            isOpen: !this.state.isOpen
          }
        );
    }

    componentWillMount(){
      this.updateShowsList();
      this.updateScheduleSlotList();
    }

    render() {
        return (
            <div className="content">
                <AddSchedModalForm show={this.state.isOpen} onClose={this.showHideInputForm} onSubmit={this.addScheduleSlot} parent={this} />
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-md-12">
                            <Card
                                cardClass=""
                                id="songlist"
                                title="Schedule"
                                //contentClass="table-responsive table-full-width"
                                content={
                                    <div style={{textAlign : "right"}}>
                                        <button className="btn btn-flat" onClick={() => {this.showHideInputForm()}}>Add Schedule Slot</button>
                                        <Table hover>
                                            <thead>
                                                <tr>
                                                    <th>Show Title</th>
                                                    <th>Start Time</th>
                                                    <th>End Time</th>
                                                    <th>Day</th>
                                                    <th style={{textAlign : "center"}}>Delete</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {
                                                    this.state.scheduleslots.map((prop,key) => {
                                                        return (
                                                            <tr key={key}>
                                                                <td>{this.showtitles[prop.showSlug]}</td>
                                                                <td>{prop.startTime}</td>
                                                                <td>{prop.endTime}</td>
                                                                <td>{dowDict[prop.dow]}</td>
                                                                <td style={{cursor: "pointer", textAlign : "center"}} onClick={() => { this.deleteScheduleSlot(prop._id)}}><i className="fa fa-trash"></i></td>
                                                            </tr>
                                                        )
                                                    })
                                                }
                                            </tbody>
                                        </Table>
                                    </div>
                                }
                            />
                        </div>

                    </div>
                </div>
            </div>
        );
    }
}

export default TableList;
