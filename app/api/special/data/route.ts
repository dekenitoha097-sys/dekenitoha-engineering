import { NextResponse } from 'next/server';
import { mysqlPool } from '@/lib/mysql';
import { isAuthorizedSpecialRequest } from '@/lib/special-auth';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  if (!isAuthorizedSpecialRequest(request)) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  let connection;
  
  try {
    connection = await mysqlPool.getConnection();
    
    // Test connection
    await connection.ping();
    
    // Get visitor statistics
    const [visitors]: any = await connection.query(`
      SELECT 
        COUNT(*) as totalVisitors,
        SUM(visit_count) as totalVisits,
        COUNT(DISTINCT language_selected) as languages,
        MAX(first_visit) as firstVisit,
        MAX(last_visit) as lastVisit
      FROM portfolio_visitors
    `);

    // Get recent events count by type
    const [events]: any = await connection.query(`
      SELECT 
        event_type,
        COUNT(*) as count
      FROM portfolio_events
      GROUP BY event_type
      ORDER BY count DESC
    `);

    // Get recent visitors
    const [recentVisitors]: any = await connection.query(`
      SELECT 
        session_id,
        language_selected,
        country,
        device_type,
        visit_count,
        first_visit,
        last_visit
      FROM portfolio_visitors
      ORDER BY last_visit DESC
      LIMIT 20
    `);

    // Get actions summary
    const [actions]: any = await connection.query(`
      SELECT 
        action_type,
        COUNT(*) as count
      FROM portfolio_actions
      GROUP BY action_type
      ORDER BY count DESC
    `);

    connection.release();

    return NextResponse.json({
      success: true,
      data: {
        visitors: visitors[0] || {
          totalVisitors: 0,
          totalVisits: 0,
          languages: 0,
          firstVisit: null,
          lastVisit: null
        },
        events: events || [],
        actions: actions || [],
        recentVisitors: recentVisitors || []
      }
    });
  } catch (error: any) {
    console.error('Database error:', error.message);
    
    if (connection) {
      try {
        connection.release();
      } catch (e) {
        // ignore
      }
    }
    
    // Return error with instructions
    return NextResponse.json({
      success: false,
      error: 'Database not connected',
      message: 'Configure DATABASE_HOST, DATABASE_USER, DATABASE_PASSWORD, and DATABASE_NAME, then create the tables using analytics-mysql.sql.',
      data: null
    });
  }
}
