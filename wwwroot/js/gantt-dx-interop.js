window.dxGanttInterop = {
    init: function (element, data) {
        // DevExtreme without jQuery
        if (!element) {
            console.error("Gantt container element not found");
            return;
        }

        // Initialize Gantt widget
        new DevExpress.ui.dxGantt(element, {
            tasks: {
                dataSource: data.tasks,
                keyExpr: "id",
                parentIdExpr: "parentId",
                startExpr: "start",
                endExpr: "end",
                progressExpr: "progress",
                titleExpr: "title",
                colorExpr: "color"
            },
            dependencies: {
                dataSource: data.dependencies,
                keyExpr: "id",
                predecessorIdExpr: "predecessorId",
                successorIdExpr: "successorId",
                typeExpr: "type"
            },
            resources: {
                dataSource: data.resources,
                keyExpr: "id",
                textExpr: "text",
                colorExpr: "color"
            },
            resourceAssignments: {
                dataSource: data.resourceAssignments,
                keyExpr: "id",
                taskIdExpr: "taskId",
                resourceIdExpr: "resourceId"
            },
            editing: {
                enabled: true, // Allow user to edit tasks
                allowTaskResourceUpdate: true
            },
            columns: [{
                dataField: "title",
                caption: "Görev",
                width: 300
            }, {
                dataField: "start",
                caption: "Başlama Tarihi",
                dataType: "date"
            }, {
                dataField: "end",
                caption: "Bitiş Tarihi",
                dataType: "date"
            }],
            scaleType: "days",
            taskListWidth: 400,
            showResources: true
        });
    }
};
