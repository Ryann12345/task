import {FC, useContext} from "react";
import {TaskContext} from "@context/TaskContext";
import {CustomModal} from "@components/Common/CommonModal";
import {Box, Divider, Typography} from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

type Props = {
    open: boolean;
    onClose: () => void;
    taskId: string;
};

export const TaskHistory: FC<Props> = ({ open, onClose, taskId }: Props) => {
    const {taskHistory} = useContext(TaskContext);
    const historyData = taskHistory[taskId] || [];

    return <CustomModal open={open} onClose={onClose}>
        <Typography variant="h5" id="modal-title" sx={{paddingBottom: 2}}>
            <b>Task History</b>
        </Typography>

        {historyData && historyData.length ? historyData.map((taskHistory, index) => <Box key={index}>
            <Box sx={{padding: '16px 0 24px 0'}}>
                <Typography variant="body1" id="modal-title" sx={{fontSize: '16px', fontWeight: 600}}>
                    {taskHistory.action}
                </Typography>
                {taskHistory.oldValue || taskHistory.newValue ? (
                    <Typography variant="body2" sx={{fontSize: '14px', color: 'grey.600', marginTop: '4px'}}>
                        {taskHistory.oldValue ? `之前: ${taskHistory.oldValue}` : ''}
                        {taskHistory.oldValue && taskHistory.newValue ? ' → ' : ''}
                        {taskHistory.newValue ? `之后: ${taskHistory.newValue}` : ''}
                    </Typography>
                ) : null}
                <Typography variant={'body2'} component='div' sx={{
                    color: 'grey.500',
                    fontSize: '12px',
                    display: 'flex',
                    justifyContent: 'flex-start',
                    alignItems: 'center',
                    marginTop: '8px'
                }}>
                    <AccessTimeIcon sx={{fontSize: 16, marginRight: '4px'}}/>
                    {taskHistory.updatedDateAndTime}</Typography>
            </Box>
            <Divider/>
        </Box>) : <>No history tracked</>}

    </CustomModal>
}