export default function LeaderboardTable({ data }) {
    return (
        <table className="table w-full mt-6">
            <thead>
                <tr>
                    <th>#</th>
                    <th>Nama</th>
                    <th>Skor</th>
                    <th>Waktu</th>
                </tr>
            </thead>
            <tbody>
                {data?.length ? (
                    data.map((row, i) => (
                        <tr key={i}>
                            <td>{i + 1}</td>
                            <td>{row.name}</td>
                            <td>{row.score}</td>
                            <td>{row.time}s</td>
                        </tr>
                    ))
                ) : (
                    <tr>
                        <td colSpan="4" className="text-center py-4 text-gray-500">
                            Belum ada data leaderboard.
                        </td>
                    </tr>
                )}
            </tbody>
        </table>
    );
}
