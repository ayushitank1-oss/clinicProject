import Link from 'next/link';
import React from 'react';

function receptionistDashboard() {
  return (
    <div>
      <Link href="/receptionist/queue">View Queue</Link>
    </div>
  );
}

export default receptionistDashboard;
