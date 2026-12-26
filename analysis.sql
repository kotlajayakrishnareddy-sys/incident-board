-- Total Incidents
SELECT COUNT(*) AS total_incidents FROM incidents;

-- SLA Breach Count
SELECT COUNT(*) AS sla_breached
FROM incidents WHERE sla_breached = 'Yes';

-- Incidents by Priority
SELECT priority, COUNT(*) AS count
FROM incidents GROUP BY priority;

-- Incidents by Team
SELECT team, COUNT(*) AS count
FROM incidents GROUP BY team;

-- Avg Resolve Time by Team
SELECT team, AVG(resolved_hours) AS avg_hours
FROM incidents GROUP BY team;
