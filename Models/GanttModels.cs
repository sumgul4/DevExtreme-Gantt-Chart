using System;

namespace BlazorGanttApp.Models
{
    public class GanttTask
    {
        public int id { get; set; }
        public int? parentId { get; set; }
        public string title { get; set; }
        public DateTime start { get; set; }
        public DateTime end { get; set; }
        public int progress { get; set; }
        public string color { get; set; }
    }

    public class GanttDependency
    {
        public int id { get; set; }
        public int predecessorId { get; set; }
        public int successorId { get; set; }
        public int type { get; set; } // 0: FS, 1: SS, 2: FF, 3: SF
    }

    public class GanttResource
    {
        public int id { get; set; }
        public string text { get; set; }
        public string color { get; set; }
    }

    public class GanttResourceAssignment
    {
        public int id { get; set; }
        public int taskId { get; set; }
        public int resourceId { get; set; }
    }

    public class GanttDataPayload
    {
        public GanttTask[] tasks { get; set; }
        public GanttDependency[] dependencies { get; set; }
        public GanttResource[] resources { get; set; }
        public GanttResourceAssignment[] resourceAssignments { get; set; }
    }
}
